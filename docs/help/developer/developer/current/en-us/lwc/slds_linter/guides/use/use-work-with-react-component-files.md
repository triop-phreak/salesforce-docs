---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab91cd5aa25a7fa1f9b42f2547dc60a4f9477e15e62909f7e313c580f4c2243b
title: Use SLDS Linter for React Component Files (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/slds_linter/guides/use/use-work-with-react-component-files.md
canonical_url: https://developer.salesforce.com/docs/platform/slds-linter/guide/use-work-with-react-component-files.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a7cb8605b2a1cba839554ffdec981f533db41544a6e36f9d76d79b085d3f9d4
products:
  - Salesforce Platform
---
# Use SLDS Linter for React Component Files (Beta)

SLDS Linter supports the ESLint React plug-in that identifies SLDS styling issues in React component files. This includes JSX, TSX, and CSS files. Use the plug-in through SLDS Linter or configure the plug-in directly in ESLint.

**note:** SLDS Linter support for linting React component files is a beta service that is subject to the Beta Services Terms at [Agreements \- Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

## Prerequisites

- Install [Node.js](https://nodejs.org/) version 22.0.0 and later.  
  We recommend using the latest [Active Long-Term Support](https://nodejs.org/en/about/previous-releases) (LTS) version of Node.js.
- Install [ESLint](https://eslint.org/) version 10.0.0 and later.

## Run the React Plug-in with SLDS Linter

The SLDS Linter package includes the React plug-in. When you run the `lint` command, it installs SLDS Linter along with the React plug-in. It scans `JSX` and `TSX` files along with the other supported file types and shows the results.

```
npx @salesforce-ux/slds-linter@latest lint
```

See [Scan Your Code](https://developer.salesforce.com/docs/platform/slds-linter/guide/use-scan-code.html) and [Autofix Your Code](https://developer.salesforce.com/docs/platform/slds-linter/guide/use-autofix-code.html).

## Run the React Plug-in with ESLint

To use the React plug-in without SLDS Linter, install the plug-in in the root directory of your project, import it, and add it to your ESLint configuration file.  
See [https://eslint.org/docs/latest/use/configure/plugins](https://eslint.org/docs/latest/use/configure/plugins).

## See Also

[SLDS Linter Rules](https://developer.salesforce.com/docs/platform/slds-linter/guide/reference-rules.html)  
[SLDS Linter Commands](https://developer.salesforce.com/docs/platform/slds-linter/guide/reference-commands.html)
