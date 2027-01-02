---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8558e2b539a58263ded1ae4c4e99246095f871aaa4a058ae68d30c6cc27d808
title: OauthCustomScopeApp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-oauthcustomscopeapp.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-oauthcustomscopeapp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5c4efbcd9beb55f9f26d6aa88627bd2f831e33c7ae512821801eda9d2b37537
products:
  - Salesforce Platform
---
# OauthCustomScopeApp

Represents the name of the connected app to which the custom scope is assigned.

## Version

Introduced in API version 46.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ApplicationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** Application
- **Relationship type:** relationship
- **Refers to:** Application

### OauthConsumerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** OauthConsumer
- **Relationship type:** relationship
- **Refers to:** OauthConsumer

### OauthCustomScopeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The name of the connected app to which the custom scope is assigned. If the connected app is part of a package, include the package’s namespace prefix with the connected app’s name. Use the following format: `<namespace_prefix>__<connected_app>`. Use two underscores (_) between the namespace prefix and connected app’s name.

This is a relationship field.
- **Relationship name:** OauthCustomScope
- **Relationship type:** relationship
- **Refers to:** [OauthCustomScope](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-oauthcustomscope.html)

