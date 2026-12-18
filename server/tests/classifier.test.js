import test from 'node:test';import assert from 'node:assert/strict';import {classifyTicket} from '../src/services/classifier.js';
test('classifies payment complaint',()=>{const r=classifyTicket('My payment was deducted but order is pending');assert.equal(r.category,'Payment Issues');assert.equal(r.department,'Payment Support');assert.ok(['High','Medium'].includes(r.priority))});
test('falls back to general enquiries',()=>{assert.equal(classifyTicket('Hello there').category,'General Enquiries')});
