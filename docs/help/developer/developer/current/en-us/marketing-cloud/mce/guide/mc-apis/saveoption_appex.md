---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c58a4eae071e011655088e07c994eb67d010d94ac9dcac75f90e2154b3c134d
title: SaveOption
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/saveoption_appex.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/saveoption_appex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15d2e6e080e6f29c459b427ebdc16ab153a1d6ea2ce808f71f326d3be61e4da8
products:
  - Marketing Cloud Engagement
---
# SaveOption

Specifies how information is overwritten. The SaveOption object provides support for upsert control on sub-object Creates and Updates.

### Properties

| Name           | Data Type                   | Description                                           |
| -------------- | --------------------------- | ----------------------------------------------------- |
| `PropertyName` | String                      | String object to which the SaveOption object applies. |
| `SaveAction`   | [SaveAction](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/saveaction.md) | Defines type of action to take upon saving.           |
