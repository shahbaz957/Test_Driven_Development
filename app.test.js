import test from "node:test"
import assert from "node:assert"
import { getfullName } from "./app.js"

test("That returns the fullname" , (t) => {
    const result = getfullName("Coders" , "Gyan")
    const expected = "Coders Gyan"
    assert.strictEqual( result , expected )
})