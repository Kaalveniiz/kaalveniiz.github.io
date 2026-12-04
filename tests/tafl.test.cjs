const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

// Exercise the actual browser script without adding exports to the shipped file.
const source = fs.readFileSync(path.join(__dirname, '../static/js/tafl.js'), 'utf8');
const context = vm.createContext({
  document: { getElementById: () => ({ style: { setProperty() {} } }) }
});
vm.runInContext(source.slice(0, source.indexOf('  aiBtn.addEventListener')) + `
  globalThis.game = {
    createInitialState, allLegalMoves, applyMove, cloneBoard,
    choose(board, turn) {
      state = { board, turn, winner: null };
      return chooseMove();
    }
  };
})();`, context);
const game = context.game;

function boardWith(pieces) {
  const board = Array.from({ length: 11 }, () => Array(11).fill('.'));
  for (const [piece, r, c] of pieces) board[r][c] = piece;
  return board;
}

function winningReplies(board, side) {
  return game.allLegalMoves(board, side).filter(move => {
    return game.applyMove(game.cloneBoard(board), move).winner === side;
  });
}

test('attackers block a corner escape instead of taking a pawn', () => {
  const board = boardWith([
    ['K', 0, 3], ['D', 0, 5], ['A', 2, 1],
    ['A', 4, 4], ['D', 4, 5], ['A', 6, 6]
  ]);
  assert.ok(winningReplies(board, 'defenders').length);
  game.applyMove(board, game.choose(board, 'attackers'));
  assert.equal(winningReplies(board, 'defenders').length, 0);
});

test('defenders save the king instead of taking a pawn', () => {
  const board = boardWith([
    ['K', 5, 5], ['A', 4, 5], ['A', 6, 5], ['A', 5, 4], ['A', 3, 6],
    ['D', 2, 2], ['A', 3, 2], ['D', 4, 0]
  ]);
  assert.ok(winningReplies(board, 'attackers').length);
  const result = game.applyMove(board, game.choose(board, 'defenders'));
  assert.notEqual(result.winner, 'attackers');
  assert.equal(winningReplies(board, 'attackers').length, 0);
});

test('both sides take an immediate win', () => {
  const positions = [
    ['defenders', [['K', 0, 3], ['A', 2, 1]]],
    ['attackers', [['K', 5, 5], ['A', 4, 5], ['A', 6, 5], ['A', 5, 4], ['A', 3, 6]]]
  ];
  for (const [side, pieces] of positions) {
    const board = boardWith(pieces);
    assert.equal(game.applyMove(board, game.choose(board, side)).winner, side);
  }
});

test('defenders avoid a capture that loses a more valuable piece in reply', () => {
  const board = boardWith([
    ['K', 5, 5], ['D', 4, 5], ['D', 6, 5], ['D', 5, 4], ['D', 5, 6],
    ['D', 2, 0], ['A', 2, 3], ['D', 2, 4], ['A', 3, 2], ['A', 0, 2]
  ]);
  function material(position) {
    return position.flat().reduce((score, piece) => score + (piece === 'D' ? 100 : piece === 'A' ? -60 : 0), 0);
  }
  const before = material(board);
  game.applyMove(board, game.choose(board, 'defenders'));
  for (const reply of game.allLegalMoves(board, 'attackers')) {
    const after = game.cloneBoard(board);
    game.applyMove(after, reply);
    assert.ok(material(after) >= before, 'avoid giving away material on the next turn');
  }
});

test('search leaves the board unchanged and selects legal moves for both sides', () => {
  const { board } = game.createInitialState();
  const before = JSON.stringify(board);
  for (const side of ['defenders', 'attackers']) {
    const move = game.choose(board, side);
    assert.ok(game.allLegalMoves(board, side).some(m => JSON.stringify(m) === JSON.stringify(move)));
    assert.equal(JSON.stringify(board), before);
  }
});

test('a side with no legal moves returns null', () => {
  assert.equal(game.choose(boardWith([['K', 5, 5]]), 'attackers'), null);
});
