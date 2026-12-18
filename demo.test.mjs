import test from 'node:test'
import assert from 'node:assert/strict'
import {money, hour, day} from './format.ts'
test('exibe a reserva no dia local', () => {
  const instant = '2026-05-02T01:00:00Z'
  assert.equal(day(instant), '01/05/2026')
  assert.equal(hour(instant), '22:00')
})
test('exibe centavos', () => assert.match(money(35.5), /35,50/))
