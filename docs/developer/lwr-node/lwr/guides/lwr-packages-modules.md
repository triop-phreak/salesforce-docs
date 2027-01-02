---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6b6178d08e885cfc993eba532840f4c4d1b8b037ae63da504879349160e5448
title: Packages and Modules in LWR on Node.js
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/lwr/guides/lwr-packages-modules.md
canonical_url: https://developer.salesforce.com/docs/platform/lwr/guide/lwr-packages-modules.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46b05cdf0260f47d3b49cdc758beee3585f3e9901f6e6420e7cde74b6964baca
products:
  - Salesforce Platform
---
# Packages and Modules in LWR on Node.js

Do you want to add dependencies to your project? What about customizing module support for your Lightning Web Runtime (LWR) on Node.js app? Read on to discover how.

You can also check out the [Configure Your Project](https://developer.salesforce.com/docs/platform/lwr/guide/lwr-configure-project.md) page for other configuration options.

## Key Terms

**Package** - A set of files that provides a functionality or feature that you can add to your project. For LWR on Node.js projects, you can add packages using package manager toolchains like npm and Yarn.

**Module** - After you install a package, the resulting set of copied files inside your project is called a module. All of your modules are stored in the `node_modules` folder.

**note:** Lightning Web Runtime (LWR) on Node.js supports only ECMAScript (ES) and Lightning Web Components (LWC) modules.

**Dependency** - A reference to a **package** in your project's `package.json` file. Each reference tells your project which version of a package to install.

## Add Modules and Dependencies

Your [Quick Start project’s](https://developer.salesforce.com/docs/platform/lwr/guide/lwr-get-started.md) `package.json` file looks something like this, with both the `lwr` and the `lwc` packages included as dependencies. When you install a package in your project, the project automatically gets added as a dependency in `package.json`.

```
{
  "name": "staticsite",
  "version": "0.0.1",
  "license": "MIT",
  "private": true,
  "type": "module",
  "scripts": {
    "clean": "rm -rf __lwr_cache__",
    "dev": "node scripts/start-server.mjs",
    "start": "MODE=prod node scripts/start-server.mjs",
    "start:amd": "MODE=compat node scripts/start-server.mjs"
  },
  "dependencies": {
    "lwc": "^2.2.0",
    "lwr": "^0.4.4"
  },
  "engines": {
    "node": ">=14.15.4 <15"
  }
}
```

LWR projects are standard npm packages, so you can add other project dependencies with typical package manager toolchains such as NPM or Yarn. (The examples that follow use npm, but the general guidance applies equally.)

For example, running the following code on the command line interface (CLI) installs the `best-library-ever` package.

```bash
npm install best-library-ever
```

After you run that command, your project's `package.json` file changes to include a dependency on the new `best-library-ever` module.

```
"dependencies": {
    "best-library-ever": "{version number}",
    "lwc": "^2.2.0",
    "lwr": "^0.4.4"
  },
```

Finally, you can import the module in your component source code and use it.

```
import { camelCase } from 'best-library-ever';
const componentName = camelCase("Component Name");
```

## Add a Lightning Web Components Dependency

Adding a Lightning Web Components (LWC) package as a dependency to your project is different than the general case described in [Manage Project Dependencies](#add-modules-and-dependencies).

**tip:** LWC packages are Lightning web components that someone else created and made distributable for reuse. If you’re curious about including an LWC package in your project, search the [npm package registry](https://www.npmjs.com/) for “LWC” or “Lightning Web Components” and discover what’s on offer. If you're interested in distributing your own Lightning web components, check out [Package and Distribute LWC OSS Components (video)](https://www.youtube.com/watch?v=uPmY14n7Xe8) or [Distribute Your Component Using npm](https://lwc.dev/guide/es_modules#distribute-your-component-using-npm).

To add an LWC package to your project use `npm` to install the module.

```bash
npm install lightning-base-components
```

When you run that command, npm adds a dependency on the module to your `package.json` file.

```
{
  "dependencies": {
    "lightning-base-components": "^1.9.0-alpha",
    "lwc": "^2.2.0",
    "lwr": "^0.4.4"
  }
}
```

Next, you have to add a directory module record to your LWC configuration in `lwr.config.json`. If you don't complete this step, your LWC module won't work as expected.

```
{
  "lwc": {
    "modules": [{ "dir": "$rootDir/src/modules" }, { "npm": "lightning-base-components" }]
  }
}
```

The [LWC documentation](https://github.com/salesforce/lwc/tree/master/packages/%40lwc/module-resolver#module-resolution) has more details on how LWC module resolution works, as does [this blog post](https://developer.salesforce.com/blogs/2020/09/lightning-web-components-module-resolution).

## Specify Module Records

You can add module records to `lwr.config.json` from any of these sources:

- **Alias module record**: A file path where a module can be resolved.
- **Directory module record**: A folder path where modules can be resolved.
- **npm package module record**: An npm package that exposes one or more modules.

Here's an example of module records in a config file. The order of the array matters. LWR iterates through the modules array and uses the first module that matches the requested module specifier.

```
{
  "lwc": {
    "modules": [
      {
        "name": "ui/button",
        "path": "src/modules/ui/button/button.js"
      },
      {
        "dir": "$rootDir/src/modules"
      },
      {
        "npm": "lightning-base-components"
      }
    ]
  }
}
```

## Next Steps

Modules are located and served by **module providers**. Your project's LWR server contains a **module registry**, which maintains a list of available module providers and helps match **module requests** to the appropriate module provider.

To learn more about how to create and use module providers, read [Module Providers for Lightning Web Runtime on Node.js](https://developer.salesforce.com/docs/platform/lwr/guide/lwr-module-providers.md).
