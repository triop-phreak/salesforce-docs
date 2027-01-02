---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d670ba2b1b381aca0b768527f8b3c0bf2830de9639aaad1ea57170f16d739d2
title: GroupData Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/groupdata/apex-class-fsl-groupdata.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-class-fsl-groupdata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c525b41c9a6356f8601f3dd6374c27064e88018e09e6e8923a971ac1d07da28e
products:
  - Field Service
---

# GroupData Class

Represents a global class that combines a group policy ID and a list of service territory IDs. `GroupData` is a required input parameter for [`FSL.ScheduleJobsApi.getJob.setTerritory`](https://developer.salesforce.com/docs/service/field-service-dev/schedulejobsapi/apex-class-fsl-schedulejobsapi.md#setterritory).

## Namespace

[FSL](https://developer.salesforce.com/docs/service/field-service-dev/apex-namespace-fsl.md)

## Usage

`GroupData` is a required input parameter for [`FSL.ScheduleJobsApi.getJob.setTerritory`](https://developer.salesforce.com/docs/service/field-service-dev/schedulejobsapi/apex-class-fsl-schedulejobsapi.md#setterritory). `GroupData` has two input parameters: `groupPolicyId` and a list of `territoryIds`.

## Example

This sample code shows you how to populate `GroupData`.

```apex
global class GroupData {
        public String groupPolicyId { get; set; }
        public List<String> territoryIds { get; set; }

        global GroupData(String groupPolicyId, List<String> territoryIds) {
            this.groupPolicyId = groupPolicyId;
            this.territoryIds = territoryIds;
        }
    }
```

``

See [`FSL.ScheduleJobsApi.getJob.setTerritory`](https://developer.salesforce.com/docs/service/field-service-dev/schedulejobsapi/apex-class-fsl-schedulejobsapi.md#setterritory) to see how to use `GroupData` with `setTerritory`.

## GroupData Properties

`GroupData` contains the following properties.

### `groupPolicyId`

The group policy of a job required by [`FSL.ScheduleJobsApi.getJob.setTerritory`](https://developer.salesforce.com/docs/service/field-service-dev/schedulejobsapi/apex-class-fsl-schedulejobsapi.md#setterritory).

#### Signature

`public String groupPolicyId { get; set; }`

#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `territoryIds`

A list of service territory IDs required by [`FSL.ScheduleJobsApi.getJob.setTerritory`](https://developer.salesforce.com/docs/service/field-service-dev/schedulejobsapi/apex-class-fsl-schedulejobsapi.md#setterritory).

#### Signature

`public List<String> territoryIds { get; set; }`

#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)
