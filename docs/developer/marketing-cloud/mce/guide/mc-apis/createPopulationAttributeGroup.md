---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c489562277a75e4d1cc860e3450953e9eb63731f078cd8a528946957fdfcc94e
title: POST /contacts/v1/attributeGroups/population
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/createPopulationAttributeGroup.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_contacts/createPopulationAttributeGroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a63b425edd22ebaf79b105eb2b6d705b1a1ac88a3bd0e0982097ead40d4fdbf6
products:
  - Marketing Cloud Engagement
---
# POST /contacts/v1/attributeGroups/population

## Overview

Creates a population within Contact Builder.

## JSON Parameters

| Name | Type   |          | Description                |
| ---- | ------ | -------- | -------------------------- |
| name | string | Required | Name of the new population |

## Responses

| Status      | Name                    | Type   | Description                                        |
| ----------- | ----------------------- | ------ | -------------------------------------------------- |
| **200**     | &nbsp;                  | &nbsp; | **Population AttributeGroup successfully created** |
| &nbsp;      | item                    | object | The newly created population item                  |
| &nbsp;      | operationstatus         | string | Current operation status                           |
| &nbsp;      | requestservicemessageid | guid   | Service message ID for the request                 |
| &nbsp;      | servicemessageid        | guid   | Service message ID for the response                |
| &nbsp;      | &nbsp;                  | &nbsp; | &nbsp;                                             |
| **default** | &nbsp;                  | &nbsp; | **Unexpected error**                               |
| &nbsp;      | message                 | string | Error message text                                 |
| &nbsp;      | errorCode               | int    | ErrorCode ID for the error                         |
