---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df5e73a84e111b6c9171001dc89d1e8e48490cd70bc5adae57647c83699a01c7
title: Import Apex Methods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/apex/apex-import-method.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/apex-import-method.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ce036d87aaac50313cfcc8253089f76d4e4a8f1b2a2250aba81d83268f16147
products:
  - Salesforce Platform
---
# Import Apex Methods

Use default import syntax in JavaScript to import an Apex method via the `@salesforce/apex` scoped packages.

## Syntax

```javascript
import apexMethodName from "@salesforce/apex/namespace.classname.apexMethodReference";
```

- `apexMethodName`—A symbol that identifies the Apex method.
- `apexMethodReference`—The name of the Apex method to import.
- `classname`—The name of the Apex class.
- `namespace`—If the class is in the same namespace as the component, don’t specify a namespace. If the class is in a managed package, specify the namespace of the managed package.

## Usage

When an Apex class name changes outside of the JavaScript source file, the class name is automatically updated in the JavaScript source file. Method and argument name changes aren’t updated in the JavaScript source file.

To call an Apex method, a Lightning web component can:

- [Wire Apex Methods to Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/apex-wire-method.md)
- [Call Apex Methods Imperatively](https://developer.salesforce.com/docs/platform/lwc/guide/apex-call-imperative.md)

**See Also**

- [Understand the Wire Service](https://developer.salesforce.com/docs/platform/lwc/data/data-wire-service-about.md)
- [Client-Side Caching of Apex Method Results](https://developer.salesforce.com/docs/platform/lwc/guide/apex-result-caching.md)
- [_MDN Web Docs_: JavaScript import syntax](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import)
- [_npm Docs_: JavaScript scoped packages](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import)
- [@salesforce Modules](https://developer.salesforce.com/docs/platform/lwc/reference/reference-salesforce-modules.md)
