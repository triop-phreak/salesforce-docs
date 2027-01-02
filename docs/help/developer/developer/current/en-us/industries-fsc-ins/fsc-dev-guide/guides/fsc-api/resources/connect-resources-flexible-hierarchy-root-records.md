---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb45f9e13952aee457dd6cc20a2ed1c33b6bf25fbbd1587cb12775f6b9f03e7f
title: Flexible Hierarchy Root Records (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-flexible-hierarchy-root-records.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-root-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6da3438616b6038acd43621875ee7111c0b8e3c3090dc957cc5638497424f467
products:
  - Financial Services
---

# Flexible Hierarchy Root Records (GET)

Get the records that match the root filter defined in a relationship graph definition. Use this API to preview the records that are eligible for rule-based hierarchy creation before starting a hierarchy generation job.

## Resource


```nolang
/connect/flexible-hierarchies/relationship-graph-definitions/${graphDefinitionId}/root-records
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/flexible-hierarchies/relationship-graph-definitions/06JRG000000001AMA2/root-records
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

68.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`graphDefinitionId`|String|ID of the relationship graph definition that defines the root filter used to identify eligible records.|Required|68.0|
|`offset`|Integer|Number of records to skip before returning results. The default value is `0`.|Optional|68.0|
|`pageSize`|Integer|Maximum number of records to return on a page. Specify a value from 1 through 10,000. The default value is `1,000`.|Optional|68.0|
|`searchText`|String|Text to search root records whose name contains the specified text.|Optional|68.0|

## Response Body for GET

[Flexible Hierarchy Root Records Response](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-flexible-hierarchy-root-records.md)

