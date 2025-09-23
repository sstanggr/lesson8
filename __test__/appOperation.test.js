const appOperations = require('../src/appOperations')

test("multiplication property of zero", ()=> {
    expect(require('../src/appOperations')(5,0)).toBe(0);
});