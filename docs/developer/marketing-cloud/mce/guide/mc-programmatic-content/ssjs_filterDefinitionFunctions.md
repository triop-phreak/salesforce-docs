---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59514fed01f9143bcd2690e9e5f112c0309bbf96eac6ace86ef41a80c52eb45e
title: Filter Definition Functions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_filterDefinitionFunctions.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_filterDefinitionFunctions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0631d28139b7c16d53892f9b364c054f06a735b09841b3901fbb65e773f6b055
products:
  - Marketing Cloud Engagement
---
# Filter Definition Functions

To retrieve, create, update, and delete data filters, use the Filter Definition functions.

## Usage

In your SSJS code, load the core library.

```js
Platform.Load("core", "1");
```

Next, initialize the object. This code example shows how to initialize a filter definition with the external key of `myFilterDef`.

```js
var fd = FilterDefinition.Init("myFilterDef");
```

After you initialize the filter definition, you can use SSJS functions to modify it.
