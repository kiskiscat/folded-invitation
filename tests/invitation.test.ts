import { expect, it } from 'vitest';
import { readFolds, packFolds } from '../src/invitation';
it('preserves punctuation and Unicode', () =>
  expect(readFolds(packFolds(['Tea & cake', 'Ёлка', '5+1']))).toEqual([
    'Tea & cake',
    'Ёлка',
    '5+1',
  ]));
it('rejects truncated invitations', () => expect(readFolds('#fold=Only')).toBeNull());
