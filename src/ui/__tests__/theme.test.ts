import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { createTheme, parseTheme } from "../theme.ts";

describe("parseTheme", () => {
    it("reads dark and light, in any case", () => {
        assert.equal(parseTheme("dark"), true);
        assert.equal(parseTheme("LIGHT"), false);
    });

    it("leaves the choice to the probe for anything else", () => {
        assert.equal(parseTheme(undefined), undefined);
        assert.equal(parseTheme(""), undefined);
        assert.equal(parseTheme("blue"), undefined);
    });
});

describe("createTheme", () => {
    it("takes the forced palette over COLORFGBG", () => {
        const stream = { isTTY: true, getColorDepth: () => 24 } as unknown as NodeJS.WriteStream;
        const env = { TERM: "xterm", COLORFGBG: "0;15" };
        assert.equal(createTheme(stream, { dark: true, env }).dark, true);
        assert.equal(createTheme(stream, { env }).dark, false);
    });
});
