---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d53447de9279b93b4a75ef3c70943d2e21d53c723eeea6cf029d2d19c71fa99c
title: Variable Utility Functions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_utilitiesVariable.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_utilitiesVariable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b79ad32908a17dbb4b61808c526fb6af2438067d7f633dd28583cf4719a97c4
products:
  - Marketing Cloud Engagement
---
# Variable Utility Functions

To set and retrieve information contained in AMPscript variables, use the Variable object. Variable names are case-insensitive. The Variable object is available only after you load the core library, and it shares values with `Platform.Variable`.

## Load

In your Server-side JavaScript code, first load the core library by using this syntax:

```js
Platform.Load("core", "1");
```
