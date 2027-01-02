---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02fd4af1610b9acba2ec70b5b050bed96d63ed9b64ebb1e5a745ef7f444d4115
title: Recipient Functions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_recipientFunctions.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_recipientFunctions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 580910b054d99312fd48089d3bcbde797e238803fe752fd86d327822bb61978e
products:
  - Marketing Cloud Engagement
---
# Recipient Functions

The Query Definition server-side JavaScript functions allow you to manipulate queries via server-side JavaScript in the following ways:

- Create
- Retrieve
- Update
- Delete
- Run

## Load

In your server-side JavaScript code, first load the core library using this syntax:

```
Platform.Load("core","1");
```

Use the sample code below as models for your own server-side JavaScript code.

## Initialize

To interact with a query definition via server-side JavaScript, you must first initialize the object. The code below initializes a query definition with the external key of 'myQueryDef'.

```
var qd = QueryDefinition.Init("myQueryDef");
```

Once you initialize the query definition, you can use the applicable server-side JavaScript functions.
