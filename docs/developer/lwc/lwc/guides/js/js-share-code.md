---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f4245f1745cca3e0a608e6495e6d1ea09987e01a0e7f426e088cf8f656cf3ae
title: Share JavaScript Code
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/js/js-share-code.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/js-share-code.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c36bef739c31060b6dae090fd12d035f1787889b3074d56c427d5d684dc50554
products:
  - Salesforce Platform
---
# Share JavaScript Code

To share code between components, create an ES6 module in an API module component and export the variables or functions that you want to share using standard JavaScript syntax. Each JavaScript file is subject to the [file size limit](https://developer.salesforce.com/docs/platform/lwc/create/create-components-javascript.md).

An [ES6 module](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules) is a JavaScript file that explicitly exports variables or functions that other modules can use. Modules make it easier to structure your code.

LWC has two patterns for sharing code:

- Create JavaScript files that export code in the same folder as the component importing the code. Import the code using a relative path. Other components can’t import this file directly. This approach supports structuring code within a component rather than sharing code with other components.
- Create an API module component (library), which is a component folder that contains one or more JavaScript files that export code. To import the code, other components use `c/componentName` syntax. Components can import code only from the main JavaScript file, which has the same name as the folder name. To share code from supplemental JavaScript files in the library, export the code from those files, then re-export it from the main JavaScript file. See the **How to Access Exports in Supplemental JavaScript Files** section.

This example uses the first pattern. Only `myComponent.js` can import code from `utils.js` and `myFunction.js`.

```
lwc
  └───myComponent
    ├──myComponent.html
    ├──myComponent.js
    ├──myComponent.js-meta.xml
    ├──myFunction.js
    └──utils.js
```

To import the code, use relative paths.

```javascript
// myComponent.js
import { getAmount, calculateCost } from "./utils";
import myFunction from "./myFunction";
```

To import from the `lwc` module, see [LWC Import Declarations](https://developer.salesforce.com/docs/platform/lwc/guide/js-share-code.md).

**tip:** A JavaScript file can export named exports or a default export. To import a named export, the code uses the specific names in `{}`. To import a default export, the code can use any name. In the previous example, `utils.js` uses named exports and `myFunction.js` uses a default export.

This example is an API module component. The folder and one JavaScript file must have the same name. In this example, the name is `mortgageUtils`.

```ascii
lwc
  ├──mortgageUtils
    ├──mortgageUtils.js
    └──mortgageUtils.js-meta.xml
  └───myComponent
    ├──myComponent.html
    ├──myComponent.js
    └──myComponent.js-meta.xml

```

To import the code into other components, use `c/componentName` syntax.

```javascript
// myComponent.js
import { getTermOptions, calculateMonthlyPayment } from "c/mortgageUtils";
```

**important:** In the `import` statement, specify the folder to import from, not the file—don’t specify a file extension. Other components can import code only from the library’s main JavaScript file, which has the same name as the folder. Components can’t import from a supplemental JavaScript file with another name or from a file in a nested folder. To share code from such files, export their functions or variables, then export them again from the main JavaScript file.

## Export Default Functions and Variables

An ES6 module can export a single default function or variable.

```
lwc
  └──myComponent
    ├──myComponent.html
    ├──myComponent.js
    ├──myComponent.js-meta.xml
    └──myFunction.js
```

```javascript
// myFunction.js
export default function () { ··· }
```

This `export` syntax also works.

```javascript
// myFunction.js
export { myFunction as default, … };
```

To refer to the default export, the component that imports the function must choose a name in the `import` statement. It doesn't have to be the name of the exported function or JavaScript file, that’s just a convention.

```javascript
// myComponent.js
import myFunction from "./myFunction";
```

## Export Named Functions and Variables

An ES6 module can export multiple named functions or variables.

```javascript
// mortgage.js
const getTermOptions = () => {
  return [
    { label: "20 years", value: 20 },
    { label: "25 years", value: 25 },
  ];
};

const calculateMonthlyPayment = (principal, years, rate) => {
  // Your calculation logic here
};

export { getTermOptions, calculateMonthlyPayment };
```

The component that imports the functions uses the exported names.

```javascript
// myComponent.js
import { getTermOptions, calculateMonthlyPayment } from "c/mortgage";
```

```
lwc
  ├──mortgage
    ├──mortgage.js
    └──mortgage.js-meta.xml
  └──myComponent
    ├──myComponent.html
    ├──myComponent.js
    └──myComponent.js-meta.xml
```

**tip:** See `mortgage` and `miscSharedJavaScript` in the [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) sample repo.

## How the LWC Compiler Resolves Component Entry Points

An LWC module `c/moduleName` exposes only one of its `moduleName` files as the entry point. The entry point can be its [JavaScript file](https://developer.salesforce.com/docs/platform/lwc/create/create-components-javascript.md) or its [CSS file](https://developer.salesforce.com/docs/platform/lwc/create/css/create-components-css-share.md). The LWC compiler resolves the module’s entry point in the following order.

1.  If `moduleName.js` exists, it’s the entry point.
2.  Otherwise, `moduleName.css` is the entry point.

If neither file is found, the compilation fails.

In this example, `utils.js` is the entry point of the `c/utils` module:

```
utils
   ├──utils.js
   └──other.js
```

Importing a function from `c/utils` resolves to `utils.js`.

```javascript
// someComponent.js
// This import is valid
import { getSomething } from "c/utils";
```

All of these imports fail:

```javascript
// someComponent.js
// These imports are invalid
import { getSomething } from "c/utils/utils.js";
import { getSomething } from "c/utils/other.js";
import { getSomething } from "c/utils/utils";
```

## How to Access Exports in Supplemental JavaScript Files

Supplemental JavaScript files use a different file name than the component or module name. To access an export from a supplemental JavaScript file, use `export from` syntax to import it and re-export it in the main JavaScript file. This syntax is a combination of `import` and `export`.

For example, let’s say you want to export code from a supplemental `moreUtils.js` file.

```
lwc
  └───utils
    ├──utils.js
    └──moreUtils.js
```

In `moreUtils.js`, export the code.

```javascript
// moreUtils.js
const someFunction = () => {
    // logic
};

const someOtherFunction = (arg1 arg2) => {
    // logic
};

export{ someFunction, someOtherFunction };
```

In `utils.js`, this statement exports the functions and makes them available to other Lightning web components. The functions aren’t available in `utils.js` unless you also import them like in the first example on this page.

```javascript
// utils.js
export { someFunction, someOtherFunction } from "./moreUtils";
```

You can also use a wildcard to export all resources from a supplemental module.

```javascript
// utils.js
export * from "./moreUtils";
```

In the component, import the functions as if they are in `utils.js`.

```javascript
// someComponent.js
import { someFunction, someOtherFunction } from "c/utils";
```

## Avoid Circular Imports

LWC doesn't support circular imports between modules. A circular import happens when module A imports from module B, and module B imports from module A. This can happen directly or through a chain of other modules. Avoid these dependency cycles in your components and shared libraries.

When a cycle exists, one of the modules loads before its dependency finishes evaluating. Imported names from that module resolve to `undefined`. Symptoms vary, but common signs include:

- `TypeError: X is not a function` when calling an imported function.
- `Cannot read properties of undefined` when accessing an imported value.
- Components that render in isolation but fail when composed with others.
- Errors that appear only after a platform upgrade changes module evaluation order.

### Identify a Circular Import

To find a cycle, trace the `import` statements between the failing module and its dependencies. Follow each imported module's own imports until you either return to the starting module or exhaust the chain. A return to the starting module confirms a cycle.

For example, this pair of modules forms a direct cycle.

```javascript
// c/alpha/alpha.js
import { useBeta } from "c/beta";
export function useAlpha() { ··· }

// c/beta/beta.js
import { useAlpha } from "c/alpha";
export function useBeta() { ··· }
```

A cycle can also span more than two modules: `c/alpha` imports from `c/beta`, `c/beta` imports from `c/gamma`, and `c/gamma` imports from `c/alpha`.

### Resolve a Circular Import

Pick one of these patterns to break the cycle.

- **Extract shared code into a third module.** Move the values that both modules need into a new library, then import them from that library in both places.
- **Merge the modules.** If two modules are tightly coupled, combine them into one.
- **Invert the dependency.** Pass the dependency as a function argument or component property instead of importing it.
- **Remove the unnecessary import.** Cycles often appear after a refactor leaves a stale import behind.

After you remove the circular import, redeploy the affected components and confirm that the original error no longer occurs.

**See Also**

- [Component JavaScript File](https://developer.salesforce.com/docs/platform/lwc/create/create-components-javascript.md)
- [Blog: ES6 In Depth: Modules](https://hacks.mozilla.org/2015/08/es6-in-depth-modules/)
- [Trailhead: Modern JavaScript Development: Learn about JavaScript ES6 features and what you can do with them](https://trailhead.salesforce.com/en/content/learn/modules/modern-javascript-development?trail_id=learn-to-work-with-javascript)
- [MDN: export statement](https://developer.mozilla.org/en-US/docs/web/javascript/reference/statements/export)
