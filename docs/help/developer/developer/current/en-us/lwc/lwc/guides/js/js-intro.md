---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a344d1c128fd27f932dae506c1dd66137d4b7eb3abef5f7e2f59b21ebbfcb764
title: JavaScript
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/js/js-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/js-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ff7d3f5c0bf846f40da4e78d525aec9658f2f2f55acfb8d683f38a287db444d
products:
  - Salesforce Platform
---
# JavaScript

Every component must have a [JavaScript file](https://developer.salesforce.com/docs/platform/lwc/create/create-components-javascript.md). JavaScript files in Lightning web components are ECMAScript 6 (ES6) modules.

In this section, you can learn how to:

- [Share JavaScript code between Lightning web components](https://developer.salesforce.com/docs/platform/lwc/guide/js-share-code.md)
- [Use third-party libraries with Locker or Lightning Web Security](https://developer.salesforce.com/docs/platform/lwc/guide/js-third-party-library.md)
- [Call APIs from JavaScript](https://developer.salesforce.com/docs/platform/lwc/guide/js-api-calls.md)
- [Dynamically Instantiate Components](https://developer.salesforce.com/docs/platform/lwc/guide/js-dynamic-components.md)

For documentation on JavaScript functions, see the [Mozilla Developer Network (MDN) JavaScript Reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference).

## JavaScript for Lightning Web Components

To speed up your LWC development, it's helpful for you to be familiar with these JavaScript features.

- Arrays ([Array.prototype.map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map), [Array.prototype.filter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter))
- [Arrow functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions)
- [Classes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes)
- [Modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)
- Objects ([Object.keys](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/keys), [Object.values](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/values))
- [Promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)
- [Variable declarations with `const` and `let`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements#declaring_variables)

**note:** Many of our examples in [lwc-recipes](https://github.com/trailheadapps/lwc-recipes/blob/main/force-app/main/default/lwc) and in this developer guide now use [async/await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function) instead of [promises](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise). async/await helps you write code that's more intuitive and resembles synchronous code. async/await is compatible with ordinary try/catch blocks around asynchronous code.

## LWC JavaScript Best Practices

LWC is an abstraction layer on top of [Web Component APIs](https://developer.mozilla.org/en-US/docs/Web/Web_Components) that simplifies your developer experience and improves productivity. To learn about LWC best practices, see [Best Practices for Development with Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/get-started/get-started-best-practices.md).
