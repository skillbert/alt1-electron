const path = require("path");
const Alt1Chain = require("@alt1/webpack").default;

function addMain(env) {
	const config = new Alt1Chain(path.resolve(__dirname, "./src/"), { nodejs: true, sourcemaps: true, ugly: false }, env);

	config.entry("alt1lite", "./main.ts");
	config.entry("appframe/index", "./appframe/index.tsx");
	config.entry("appframe/alt1api", "./appframe/alt1api.ts");
	config.entry("overlayframe/index", "./overlayframe/index.tsx");
	config.entry("settings/index", "./settings/index.tsx");
	config.entry("tooltip/index", "./tooltip/index.tsx");
	config.entry("tests/index", "./tests/index.ts");
	config.output(path.resolve(__dirname, "dist"));
	if (!config.opts.production) {
		config.chain.devtool("eval");
	}
	config.addExternal("canvas", null);
	config.addExternal("sharp", null);
	return config.toConfig();
}

module.exports = (env = {}) => [addMain(env)];
