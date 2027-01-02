---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5fb49e44afad95ce9c512d8e2be45d2d86c4c04a2be6907b6abe25f89797e059
title: Asset Service Level Objective DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-asset-service-level-objective-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-asset-service-level-objective-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9a2cc74851e670ab382407cd88f5ec23db406b7690445bb8558a5f9dd5f1fd7
products:
  - Data 360
---
# Asset Service Level Objective DMO

The Asset Service Level Objective (SLO) DMO represents SLO data that's transmitted over a network, such as a computer network or a telecommunications network. SLO data stores details, such as source and destination IP addresses, timestamps, and data types (for example, TCP and UDP).

## API Name

`ssot__AssetServiceLevelObjective__dlm`

## Category

Other

## Primary Subject Area

Communications

## Primary Key Label

Asset Service Level Objective ID (`ssot__Id__c`).

## Relationships

| DMO Label                     | DMO Field Label | Cardinality       | Related DMO Label | Related DMO Field Label |
| ----------------------------- | --------------- | ----------------- | ----------------- | ----------------------- |
| Asset Service Level Objective | Asset ID        | Many To One (N:1) | Network Usage     | Asset ID                |

## Fields

| Label                                          | API Name                                     | Description                                                                                                                                                                                                                                                                                       | Data Type                              |
| ---------------------------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| Data Source: Org / Field Label. Required.      | Data Source: Org / Field API Name. Required. | Data Source:Original Content. Required.                                                                                                                                                                                                                                                           | Data Source: Org / Data Type Required. |
| Asset                                          | `ssot__AssetId__c`                           | The ID of the asset related to the Service Level Objective (SLO).                                                                                                                                                                                                                                 | Text                                   |
| Asset Measure                                  | `ssot__AssetMeasure__c`                      | The specific metric being considered for the Service Level Objective (SLO), such as Network Bandwidth, Latency, or Jitter.                                                                                                                                                                        | Text                                   |
| Asset Service Level Objective ID               | `ssot__Id__c`                                | The unique ID for the Service Level Objective (SLO).                                                                                                                                                                                                                                              | Text                                   |
| Asset Service Level Objective Status           | `ssot__AssetServiceLevelObjectiveStatus__c`  | The current state of an asset's Service Level Objective, indicating whether the performance and reliability targets are being met.                                                                                                                                                                | Text                                   |
| Conformance Comparator                         | `ssot__ConformanceComparatorText__c`         | Operator specifying how the measured value should relate to the target.                                                                                                                                                                                                                           |                                        |
| Conformance Period                             | `ssot__ConformancePeriodNumber__c`           | The time period over which the metric is evaluated.                                                                                                                                                                                                                                               | Number                                 |
| Conformance Period Unit of Measure             | `ssot__ConformancePeriodUOMId__c`            | The unit used to quantify the time period over which the metric is evaluated.                                                                                                                                                                                                                     | Text                                   |
| Description                                    | `ssot__Description__c`                       | A brief description of the SLO.                                                                                                                                                                                                                                                                   | Text                                   |
| Grace Period                                   | `ssot__GracePeriodNumber__c`                 | The time allowed to fix the issue before it is considered a breach.                                                                                                                                                                                                                               | Number                                 |
| Grace Period Unit of Measure                   | `ssot__GracePeriodUOMId__c`                  | The unit of measure for the time allowed to fix the issue before it is considered a breach.                                                                                                                                                                                                       | Text                                   |
| Internal Organization                          | `ssot__InternalOrganizationId__c`            | A reference ID to the business unit or other internal organization that owns the Asset Service Level Organization.                                                                                                                                                                                | Text                                   |
| Key Qualifier Asset Service Level Objective ID | `KQ__Id__c`                                  | A unique identifier that references a specific Service Level Objective (SLO) in the context of a particular asset. This ID is essential for distinguishing and managing SLOs that are tied to specific assets, ensuring precise tracking of performance and reliability targets for those assets. | Text                                   |
| Name                                           | `ssot__Name__c`                              | A Human-readable name for the Service Level Objective.                                                                                                                                                                                                                                            | Text                                   |
| Threshold Target                               | `ssot__ThresholdTargetNumber__c`             | The threshold value for warnings or alerts.                                                                                                                                                                                                                                                       | Number                                 |
| Threshold Target Unit of Measure               | `ssot__ThresholdTargetUOMId__c`              | The unit of measure used for the threshold value for warnings or alerts.                                                                                                                                                                                                                          | Text                                   |
| Validity End Date                              | `ssot__ValidityEndDate__c`                   | The date and time when the Service Level Objective validity ends.                                                                                                                                                                                                                                 | Date                                   |
| Validity Start Date                            | `ssot__ValidityStartDate__c`                 | The date and time when the Service Level Objective validity starts.                                                                                                                                                                                                                               | Date                                   |
