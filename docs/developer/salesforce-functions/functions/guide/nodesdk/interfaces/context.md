---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9ee60162095e63647604407bf1c2fcc837109aafebd7602da7948840099692a
title: "Interface: Context"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforce-functions/functions/guide/nodesdk/interfaces/context.md
canonical_url: https://developer.salesforce.com/docs/platform/functions/guide/context.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b42152768994fbdb8547305a71fca33e7b8427bbb810a55b97e293a5f9631fb
products:
  - Salesforce Platform
---
[sf-fx-runtime-nodejs](https://developer.salesforce.com/docs/platform/functions/NODE_README.md) / Context

# Interface: Context

Represents the connection to the execution environment and the Salesforce instance that the function is associated with.

## Properties

### id

The unique identifier for a given execution of a function.

• `Readonly` **id**: _string_


---

### org

Information about the invoking Salesforce organization.

• `Optional` `Readonly` **org**: [_Org_](https://developer.salesforce.com/docs/platform/functions/guide/org.md)

