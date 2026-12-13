import test from 'node:test'; import assert from 'node:assert/strict';
import {checkTaiwanPlate,normalizePlate} from '../src/index.js';
test('current format',()=>{const r=checkTaiwanPlate('ABC-1234');assert.equal(r.valid,true);assert.equal(r.display,'ABC-1234');});
test('lowercase and no hyphen normalized',()=>{assert.equal(normalizePlate(' abc 1234 '),'ABC1234');assert.equal(checkTaiwanPlate('abc1234').valid,true);});
test('legacy motorcycle format',()=>{const r=checkTaiwanPlate('123-ABC');assert.equal(r.valid,true);assert.equal(r.kind,'motorcycle-legacy');});
test('invalid formats',()=>{assert.equal(checkTaiwanPlate('AB-123').valid,false);assert.equal(checkTaiwanPlate('').valid,false);assert.equal(checkTaiwanPlate(null).valid,false);});
