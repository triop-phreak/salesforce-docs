---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5464b9e61b92a11dba489fab9b0e2b03a418daa9c019834428a346826441044a
title: TypeScript Type Definitions for LWC (Developer Preview)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/ts.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/ts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a66e95d279f95f810766c4a59d5f8ea4b1257676bee66190bb6392b4282fda0b
products:
  - Salesforce Platform
---
# TypeScript Type Definitions for LWC (Developer Preview)

**note:** This feature is available as a developer preview. This feature isn’t generally available unless or until Salesforce announces its general availability in documentation or in press releases or public statements. All commands, parameters, and other features are subject to change or deprecation at any time, with or without notice. Don't implement functionality developed with these commands or tools.

Beginning in Winter '25, you can use Salesforce type definitions with TypeScript v5.4.5 to develop Lightning web components (LWCs).

**important:** Before you start this workflow, make sure you have already installed the [Visual Studio (VS) Code Salesforce Extension Pack](https://marketplace.visualstudio.com/items?itemName=salesforce.salesforcedx-vscode). If you aren't using VS Code, you have to manually install these Node Package Manager (npm) packages in your project:

- [`@salesforce/lightning-types`](https://www.npmjs.com/package/@salesforce/lightning-types)
- [`lwc`](https://www.npmjs.com/package/lwc)

For more guidance, see [Manually Install the Lightning Types Package](#manually-install-the-lightning-types-package).

To use type definitions in your LWC project, follow these steps:

1. [Enable TypeScript Support](#enable-typescript-support-for-your-lwc-project)
2. [Add the TypeScript Package](#add-the-typescript-package-to-your-lwc-project)
3. [Compile TypeScript Components to JavaScript](#compile-your-typescript-components-to-javascript)

For a list of available Salesforce types, see [Salesforce Lightning Types](#salesforce-lightning-types).

## What are the Benefits of Using Type Definitions?

TypeScript is a superset of JavaScript that can improve developer productivity and code quality. It supports build-time type checking, which helps catch errors in your code and improves code reliability. To boost code discoverability and quality, use type-based auto-completion and static type analysis in development environments like [Visual Studio Code (VS Code)](https://developer.salesforce.com/docs/platform/lwc/get-started/get-started-editor-linter-org.md). Other benefits of TypeScript development include greater type safety and easier code maintainability.

## Enable TypeScript Support for Your LWC Project

Before you can add TypeScript files to your LWC project, you have to configure your project to support TypeScript code.

First, in your project's `settings.json`, set the feature flag `salesforcedx-vscode-lwc.preview.typeScriptSupport` to `true`.

```
{
  "salesforcedx-vscode-lwc.preview.typeScriptSupport": true
}
```

Save your changes to automatically create a `tsconfig.json` file in the `lwc` folder, or the folder that contains your project's components. If you don't see a new `tsconfig.json`, restart VS Code.

```
.../lwc
    ├──contact
    ├──account
    ├──tsconfig.json
```

**note:** TypeScript’s `experimentalDecorators` is no longer supported. You must either specify `"experimentalDecorators": false` or remove the option from your `tsconfig.json` file.

Here's an example of a complete `tsconfig.json` file with the correct `compilerOptions` settings for TypeScript support.

```
{
  // These sections are automatically generated

  "extends": "../../../../.sfdx/tsconfig.sfdx.json",
  "include": [
    "**/*.ts",
    "../../../../.sfdx/typings/lwc**/*.d.ts"
  ],
  "exclude": [
    "**/__tests__/**"
  ],

  // You have to manually add the compilerOptions section

  "compilerOptions": {
    "experimentalDecorators": false
  }
}
```

## Add the TypeScript Package to Your LWC Project

Add TypeScript to your project via the npm registry. The following `npm` command downloads TypeScript and sets a project dependency on the `typescript` package in your `package.json`. The minimum supported version is v5.4.5.

```
npm install typescript --save-dev
```

## Compile Your TypeScript Components to JavaScript

The LWC compiler doesn't compile TypeScript files. Before you can deploy TypeScript LWCs, you must convert your TypeScript code to Javascript.

![TypeScript Compilation to JavaScript Workflow](https://developer.salesforce.com/media/TS_to_JS_workflow.png)

When you deploy your components, the Salesforce platform doesn't store or save your TypeScript code. Your TypeScript files exist only on the client-side: either on your local machine or in your source control system. **You** are in charge of managing them.

For example, here's an example of what a deployed TypeScript component (`contact`) looks like in your local project directory, prior to being compiled to JavaScript.

```
.../lwc/contact
    ├──contact.html
    ├──contact.ts
    ├──contact.css
    ├──contact.js-meta.xml
```

To convert all of your TypeScript code to JavaScript, run `tsc` on the command line for your entire `lwc` directory.

```bash
# From the project root directory
npx tsc --project ./path/to/lwc
```

This command generates a JavaScript version of each of your TypeScript components. Here's an example of the compiled component folder output for the sample component `contact`.

```
.../lwc/contact
    ├──contact.html
    ├──contact.js     # JavaScript file produced by the TypeScript compiler
    ├──contact.ts
    ├──contact.css
    ├──contact.js-meta.xml
```

For more guidance on managing TypeScript and JavaScript code in your project, see [Use a Source Control System](#use-a-source-control-system).

## Write Jest Tests for TypeScript Components

The `sfdx-lwc-jest` test runner compiles TypeScript test files out of the box, so you don't need to make any `jest.config.js` changes. To add a TypeScript test for an LWC, follow these steps.

### Step 1: Write the Test File

Save the test as `.test.ts` under the component's `__tests__` folder. The test structure is the same as a JavaScript test.

For the full test structure, matchers, and patterns, see [Write Jest Tests for Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/testing/unit-testing-using-jest-create-tests.md). For background on Jest's TypeScript support, see [Jest: Getting Started — Using TypeScript](https://jestjs.io/docs/getting-started#using-typescript). For guidance on the non-null assertion operator (`!`), see [Use Non-Null Assertions Safely](#use-non-null-assertions-safely).

### Step 2: Install Jest Type Definitions

Install the Jest type definitions as a dev dependency so your editor recognizes Jest globals like `describe`, `it`, and `expect`.

```bash
npm install --save-dev @types/jest
```

### Step 3: Update tsconfig.json

Add `"jest"` to the `types` array in your `tsconfig.json` `compilerOptions`. For the rest of the settings, see [Enable TypeScript Support for Your LWC Project](#enable-typescript-support-for-your-lwc-project).

```
"compilerOptions": {
  "types": ["jest"]
}
```

### Step 4: Run the Test

Run TypeScript tests with the same `npm run test:unit` script that runs JavaScript tests.

```bash
npm run test:unit
```

## Convert an Existing JavaScript Component to TypeScript

Do you have a JavaScript LWC in your project's `lwc` folder that you want to convert to TypeScript? Follow these steps to update your component.

1. In the component folder, change the component to TypeScript by changing the extension of the script file from `.js` to `.ts`.
2. Run the TypeScript compiler and resolve any compilation errors that occur.

To resolve any errors that occur during this process, see [Migrating from JavaScript: Moving to TypeScript Files](https://www.typescriptlang.org/docs/handbook/migrating-from-javascript.html#moving-to-typescript-files).

## Salesforce Lightning Types

While TypeScript support for LWC is in developer preview, the types in `@salesforce/lightning-types` are limited. We're working on adding more type definitions to this package. You can see a complete list of available types in [the package README](https://www.npmjs.com/package/@salesforce/lightning-types?activeTab=readme).

The [VS Code Salesforce Extension Pack](https://developer.salesforce.com/docs/platform/lwc/guide/get-started-editor-linter-org.html) automatically installs type definitions for `lwc`, `@salesforce/apex`, `@salesforce/schema`, `lightning/messageService`, and some wire adapters. Type definitions provided by the Extension Pack are subject to change, and will be moved to the `@salesforce/lightning-types` package by the end of the developer preview.

If you aren't using VS Code, you have to manually install these packages in your project.

### Manually Install the Lightning Types Package

First, we recommend installing `@salesforce/lightning-types` using npm, like this:

```
npm install --save-dev @salesforce/lightning-types
```

Then, create a new `d.ts` file in your project that imports all the type definitions from `@salesforce/lightning-types`. This sample file `salesforce.d.ts` contains the recommended import statement, and the file is nested in its project's `types` directory.

```
import "@salesforce/lightning-types";
```

Finally, in your project's `tsconfig.json` file, add a reference to your new `.d.ts` file. You should also update the `paths` compiler option. Every LWC module you use must be mapped in this section.

```
{
  "include": [
    "**/*.ts",
    "../../../../.sfdx/typings/lwc/**/*.d.ts",
    "../../../../types/salesforce.d.ts",
    "**/*.d.ts"
  ],
  "compilerOptions": {
    "paths": {
      "c/button": ["./src/modules/button/button.ts"],
      "c/bar": ["./src/modules/bar/bar.ts"],
    }
  }
}
```

Now, in your TypeScript component files, you can import Salesforce Lightning types like this:

```
import LightningButton from "lightning/button";
```

## Lightning Base Components

The `@salesforce/lightning-types` package provides type definitions for some base components. These type definitions help you write type-based code when working with base components. Importing `@salesforce/lightning-types` is required once per project, as shown by the `salesforce.d.ts` file.

For example, here's a custom component that uses the `lightning-button` base component.

```
import { LightningElement, api } from 'lwc';
import LightningButton from 'lightning/button';
export default class Hello extends LightningElement {
    // @ts-ignore
    @api
    greeting = 'World';
    buttonLabel = 'Submit';
    private buttonRef: LightningHTMLElement<LightningButton> | null = null;

    renderedCallback() {
        const element = this.template.querySelector('lightning-button') as LightningHTMLElement<LightningButton> | null;
    }
    handleClick(event: CustomEvent) {
        if (this.buttonRef) {
            console.log("Button label:", this.buttonRef.label);
        }
    }
}
```

The example uses `this.template.querySelector()` to find the first `lightning-button` component in the template. Because the `querySelector` method can return _any_ element, but we expect to receive a `lightning-button`, we use a type assertion to get the correct type. Component classes are instances of `LightningElement`, but elements used in templates are instances of `HTMLElement`, so we use the `LightningHTMLElement` helper to get the correct type.

```
<template>
    <lightning-card title="Hello Button" icon-name="custom:custom14">
        <div class="slds-var-m-around_medium">Hello, {greeting}!</div>
        <lightning-button label={buttonLabel} onclick={handleClick}></lightning-button>
    </lightning-card>
</template>
```

**note:** The VS Code Salesforce Extension Pack doesn't currently support the `LightningHTMLElement` helper type. We're working on resolving this issue before TypeScript transitions out of Developer Preview.

## Ambient Modules

If your project uses a component that doesn't have type definitions available, you can declare an ambient module and define your own types. Here's an example of an ambient module for the `VendorButton` class:

```
declare module "vendor/button" {
  import { LightningElement } from "lwc";

  export class VendorButton extends LightningElement {
    handleClick(event: ClickEvent): void;
    label?: string;
  }
}
```

We're working on creating new types for first-party Salesforce modules. For more information, see [Salesforce Lightning Types](#salesforce-lightning-types).

## Considerations and Limitations

After you integrate TypeScript into your LWC project, be aware of these restrictions.

### Manage Your TypeScript Version

You're wholly responsible for managing custom TypeScript configurations and TypeScript compiler upgrades for your project. To learn what's new for each release of TypeScript, review the Release Notes in [TypeScript Documentation](https://www.typescriptlang.org/docs/).

### Use a Source Control System

If you integrate TypeScript into your project, we recommend you manage your code using a source control system like Git. TypeScript code isn't stored on the Salesforce platform. You can't deploy TypeScript code or retrieve it from the platform.

### Use Non-Null Assertions Safely

The `shadowRoot` property of an element and the `template` property of a component are always defined in shadow DOM rendering mode and always null in light DOM rendering mode. To satisfy the type checker, you can safely add a non-null assertion (`!`) for components that use shadow DOM. If you use the `!` assertion for components using light DOM, it will result in a runtime error.

**`this.template` inside a component**

Use `this.template!` only when the component uses shadow DOM. In a light DOM component, `this.template` is always `null` at runtime. 

**`shadowRoot` on an element returned by `createElement`**

Use `element.shadowRoot!` only when the element was created from a shadow DOM component. For a light DOM component, `element.shadowRoot` is always `null`. Note that this applies to the element, not the `this.shadowRoot` inside the parent component, which is always `null`.

### Using Decorators with the VS Code Extension

The Salesforce VS Code extension automatically adds types for LWC into your project. However, the included types are incompatible with setting the `experimentalDecorators` compiler options to `false`. Although this setting is required, it causes TypeScript to report an error every time you use a decorator.

To suppress this error, add either `// @ts-ignore` or `// @ts-expect-error` on the line preceding each decorator usage, like this:

```
export default class extends LightningElement {
  // @ts-ignore
  @api myString?: string;

  // @ts-expect-error
  @api myNumber?: number;
}
```

**note:** We're working on resolving this issue before TypeScript transitions out of Developer Preview. We recommend that you plan to remove this error suppression once we've updated the tools and data types such that they are no longer required.

### TypeScript Limitations

For now, LWC support for TypeScript excludes these use cases.

- Using TypeScript with the Salesforce CLI
- Source map debugging using TypeScript
- Non-Salesforce types
- Type definitions for custom Salesforce fields and objects
