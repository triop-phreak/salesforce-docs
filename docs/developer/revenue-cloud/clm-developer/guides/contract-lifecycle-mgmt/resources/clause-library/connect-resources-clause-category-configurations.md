---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 091f3c180c1d005e0a3e11c170b5ce8904f6056d49ea8dabf9a726fe81593dc7
title: Clause Category List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/resources/clause-library/connect-resources-clause-category-configurations.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-resources-clause-category-configurations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd56c96e34745308cc4463e23bf9a6ac241a2ce68bfd471a1185a255e99add79
products:
  - Salesforce Contracts
---

# Clause Category List

Access list of clause categories from the configuration.

## Resource


```nolang
/connect/clause-library/clause-category-configurations
```

## Example URI


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/68.0/connect/clause-library/clause-category-configurations
```

## Available Version

57.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`name`|String|The name of the clause category.|Required|57.0|
|`usageType`|String|The usage type for the clause category. Valid values are `Contract Clause Category ` or `Disclosure Category`.|Required|57.0|

## Response Body for GET

[Clause Library Category Response](https://developer.salesforce.com/docs/revenue/responses/connect-responses-clause-categories-respons.md)

