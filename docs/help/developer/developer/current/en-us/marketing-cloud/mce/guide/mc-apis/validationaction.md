---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8290dc9f224ea9046fee30f92cd30996f5ff85ddec998199dfab896b36c8f7aa
title: ValidationAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/validationaction.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/validationaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca07965146b2b84247764ce414619c19470bd8916932b6b21b8d6b0fef5039cf
products:
  - Marketing Cloud Engagement
---
# ValidationAction

The ValidationAction object is the base class of all validation actions.

## Properties

| Name                | Data Type                                      | Description                    |
| ------------------- | ---------------------------------------------- | ------------------------------ |
| `ValidationOptions` | Array of [APIProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/apiproperty.md) objects | Options for validation object. |
| `ValidationType`    | String                                         | Specified type of validation.  |
