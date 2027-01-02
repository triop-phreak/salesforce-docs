---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 525e58bcab10e47daf1163756c3101bed5ef202303b718e54fc67f3bf27e4203
title: Asset Service Level Objective Consequence DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-asset-service-level-objective-consequence-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-asset-service-level-objective-consequence-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5c71bdacf490363d5f06332f43dbbe77eb6d518703ea1edc37402a72c2d9e9a
products:
  - Data 360
---
# Asset Service Level Objective Consequence DMO

The Asset Service Level Objective (SLO) Consequence DMO represents network communications data that's sent over a network when the SLO isn't met. These are computer networks or telecommunications networks that include all data packets sent and received over a network, such as emails, voice calls, video streaming, web browsing, or any other type of data transfer.

## API Name

`ssot__AssetServiceLevelObjectiveConsequence__dlm`

## Category

Other

## Primary Subject Area

Communications

## Primary Key Label

Asset Service Level Objective Cnsqnc ID (`ssot__Id__c`).

## Relationships

| DMO Label                                 | DMO Field Label | Cardinality       | Related DMO Label             | Related DMO Field Label |
| ----------------------------------------- | --------------- | ----------------- | ----------------------------- | ----------------------- |
| Asset Service Level Objective Consequence | Asset ID        | Many To One (N:1) | Asset Service Level Objective | Asset ID                |
| Asset Service Level Objective Consequence | Asset ID        | Many To One (N:1) | Network Usage                 | Asset ID                |

## Fields

| Label                                          | API Name                               | Description                                                                                                                                                                                                                                                                                                   | Data Type |
| ---------------------------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Asset                                          | `ssot__AssetId__c`                     | The ID of the asset related to the Service Level Objective (SLO) consequence.                                                                                                                                                                                                                                 | Text      |
| Asset Service Level Objective Cnsqnc ID        | `ssot__Id__c`                          | The unique identifier for the Service Level Objective (SLO) consequence.                                                                                                                                                                                                                                      | Text      |
| Data Source                                    | `ssot__DataSourceId__c`                | The origin of the data used for analysis, monitoring, or reporting. This includes network devices, servers, monitoring tools, and user devices.                                                                                                                                                               | Text      |
| Data Source Object                             | `ssot__DataSourceObjectId__c`          | A specific object or component within a data source that provides detailed information or metrics for analysis.                                                                                                                                                                                               | Text      |
| Internal Organization                          | `ssot__InternalOrganizationId__c`      | A reference ID to the business unit or other internal organization that owns the Asset Service Level Organization consequence.                                                                                                                                                                                | Text      |
| Key Qualifier Asset Service Level Objective ID | `KQ__Id__c`                            | A unique identifier that references a specific Service Level Objective (SLO) consequence in the context of a particular asset. This ID is essential for distinguishing and managing SLOs that are tied to specific assets, ensuring precise tracking of performance and reliability targets for those assets. | Text      |
| Service Level Spec Consequence                 | `ssot__ServiceLevelSpecConsequence__c` | The actions or penalties that occur when the Service Level Objective isn’t met.                                                                                                                                                                                                                               | Text      |
