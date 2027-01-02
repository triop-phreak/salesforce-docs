---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 307b457cf54cc29cc3b72d4a40876e7e9a5cff1b66c020047a0ddd6fde8bc105
title: Install sfdx-lwc-jest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/testing/unit-testing-using-jest-installation.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/unit-testing-using-jest-installation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6c12626d29b976d45f4565ef7eae28b47d08b747ee5fa682c1f24791acedc21
products:
  - Salesforce Platform
---
# Install `sfdx-lwc-jest`

Install `sfdx-lwc-jest` and its dependencies into each Salesforce DX project. `sfdx-lwc-jest` works in Salesforce DX projects only.

## Prerequisites

Before installing `sfdx-lwc-jest`, install Node.js and npm.

- [Node.js](https://nodejs.org/)

  This page lists two releases of Node.js. We recommend using the “LTS” (Long-Term Support) version, rather than the “Current” version.

- [npm](https://www.npmjs.com/get-npm)

  When you install Node.js, npm also installs. You may need to update npm though, so visit the npm website for instructions.

## Install Jest and Its Dependencies into Your Project with the Salesforce CLI

The simplest way to install Jest and its dependencies is to run the Salesforce CLI command [`sf force lightning lwc test setup`](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_force_lightning.htm#cli_reference_force_lightning_lwc_test_setup). Run the command from the top-level directory of each Salesforce DX project. This command creates the necessary configuration files and installs the `sfdx-lwc-jest` package for you.

## Install Jest and Its Dependencies Manually

If you work in an environment where you can’t use the Salesforce CLI, you can set up your test dependencies yourself.

To install `sfdx-lwc-jest` and its dependencies, run these commands once from the top directory of each Salesforce DX project.

```bash
npm install
npm install @salesforce/sfdx-lwc-jest --save-dev
```

By default, an SFDX project includes these script entries in the `scripts` block of its `package.json` file. If your project’s file doesn’t include them, add them.

```json
{
  ...
  "scripts": {
    ...
    "test": "npm run test:unit",
    "test:unit": "sfdx-lwc-jest",
    "test:unit:watch": "sfdx-lwc-jest --watch",
    "test:unit:debug": "sfdx-lwc-jest --debug",
    "test:unit:coverage": "sfdx-lwc-jest --coverage",
    ...
  },
  ...
}
```

**See Also**

- [Github repo: sfdx-lwc-jest](https://github.com/salesforce/sfdx-lwc-jest)
