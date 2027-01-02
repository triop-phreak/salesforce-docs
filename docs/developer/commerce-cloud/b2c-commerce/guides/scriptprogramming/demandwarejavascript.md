---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5eb32a2f8e92824a2fc8bd31e97f39c87d85cdf2bb8620ebc2141f0bafaca99
title: Script Programming
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/scriptprogramming/demandwarejavascript.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/demandwarejavascript.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df316618e29d0e57785b03d0850bbbbdf95eb9ba2ec8262c82b5010b1fc9f145
products:
  - B2C Commerce
---
# Script Programming

Use B2C Commerce JavaScript to customize your ecommerce storefront application.

For details on specific B2C Commerce Script API, see the B2C Commerce API documentation.

- Use B2C Commerce JavaScript to:

  - Add new calculations and logic to business processes
  - Create business objects (data)
  - Call web services
  - Integrate back-end systems
  - Process XML data
  - Share information across users

- Use client-side processing to:
  - Validate user input (for example, checking values entered in forms)
  - Prompt users for confirmation and showing error or informational boxes
  - Conditionalize HTML
  - Perform other functions not requiring information from the server

## Industry Standards

B2C Commerce JavaScript is based on Rhino JavaScript. Multiple language versions are supported. The active compatibility mode determines the language version. Compatibility modes earlier than 21.2 use the ECMAScript 5 language version. Compatibility modes 21.2 or later enable the latest language version that includes some ECMAScript 6 constructs. See [Compatibility Mode Changes](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/site-development/b2c-compatibility-mode-considerations.md) for details.

B2C Commerce supports the following:

- Mozilla extensions up to JavaScript 1.8
- ECMAScript for XML (E4X)
- Optional type specification support from JavaScript 2.0/ECMA 4th edition proposal and ActionScript, as in the following examples:
  - `let a: String;`
  - `let p: dw.catalog.Product;`
- Nonstandard behavior for older compatibility modes.

### What Javascript Engine Does B2C Commerce Use?
On server side, B2C Commerce uses the Mozilla Rhino JavaScript engine to translate the Javascript from developers to Java that can be understood by the server. Any server side JavaScript code is executed by Rhino.

#### What Rhino version does Salesforce B2C Commerce use?
| Compatibility mode | Rhino Version | VERSION_ES6 |
| ------------------ | ------------- | ----------- |
| 22.7               | 1.7.14        | set         |
| 21.2               | 1.7.13        | set         |
| earlier ones       | 1.7R5         | not set     |

