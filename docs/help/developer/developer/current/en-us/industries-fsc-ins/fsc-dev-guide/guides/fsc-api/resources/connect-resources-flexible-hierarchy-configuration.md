---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c777d5362c656c1fbd559cbbf73d087842a40230aa863e42505fd885ed33f324
title: Flexible Hierarchy Configuration (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-flexible-hierarchy-configuration.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-flexible-hierarchy-configuration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e00ed10505e333788e8cd6a703f9a6a976721163a708d0442efd19e11e3c1a7
products:
  - Financial Services
---

# Flexible Hierarchy Configuration (GET)

Get the configuration of a flexible hierarchy, including the objects and their display fields, relationships, and summary rollups. The viewer context, graph or grid, determines which display fields are returned.

## Resource


```nolang
/connect/flexible-hierarchies/{hierarchyId}/configuration
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/flexible-hierarchies/1aWxx0000004FH1EAM/configuration?context=graph
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

68.0

## HTTP Methods

GET

## Path Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`hierarchyId`|String|ID of the flexible hierarchy.|Required|68.0|

## Query Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`context`|String|Viewer context that determines which display fields are returned. Valid values are: `graph` and `grid`. The default value is `graph`.|Optional|68.0|

## Response Body for GET

[Flexible Hierarchy Configuration Response](https://developer.salesforce.com/docs/industries/fsc-dev-guide/responses/connect-responses-flexible-hierarchy-config.md)
