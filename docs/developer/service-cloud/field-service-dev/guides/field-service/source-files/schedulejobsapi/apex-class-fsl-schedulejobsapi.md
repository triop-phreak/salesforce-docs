---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3af120bc1401ca6176349469d5a625144b73c3887b01165c231147eaae0766f
title: ScheduleJobsApi Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/schedulejobsapi/apex-class-fsl-schedulejobsapi.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-class-fsl-schedulejobsapi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6cb38467db0eda2f54910727bc998cb428d326441cca0d85ed2bc99a8a224090
products:
  - Field Service
---

# ScheduleJobsApi Class

Represents configurations to the Territory tab that is available for all scheduled jobs that are categorized under Enhanced Optimization.

## Namespace

[FSL](https://developer.salesforce.com/docs/service/field-service-dev/apex-namespace-fsl.md)

## Usage

This API uses two methods, `getJob` and `setTerritory`. `getJob` passes a job to `setTerritory`, and `setTerritory` applies a `territoryID` and `groupPolicyID` to that job via [GroupData](https://developer.salesforce.com/docs/service/field-service-dev/groupdata/apex-class-fsl-groupdata.md#groupdata-class).

## ScheduleJobsApi Methods

`ScheduleJobsApi` includes the following static methods.

### `getJob`

Passes a scheduled job to the`setTerritory` method, which modifies the territories.

#### Signature

`global static ScheduleJobsApi getJob(String jobName)`

#### Parameters

- _jobName_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      Required. The name of the job to update for service territory. The job name is case-sensitive.

#### Return Value

Type: ScheduleJobsApi(validateJobId(jobId))

#### Usage

This method passes a job to [`setTerritory`](#setterritory), which updates the Territory tab. See [setTerritory](#setterritory) for sample code.

### `setTerritory`

Sets territories for a job returned by `getJob` and performs various validation checks.

#### Signature

`public void setTerritory(List<GroupData> groupList)`

#### Parameters

- _groupList_

    - : Type: List\<[GroupData](https://developer.salesforce.com/docs/service/field-service-dev/groupdata/apex-class-fsl-groupdata.md#groupdata-class)>

      Required. A list of `GroupData` objects representing the territories and group policies to be associated with the job.

#### Return Value

Type: Void

#### Usage

This method configures the Territory tab based on optimized territory and scheduling policy for a scheduled job. Here are two examples of code that configures the territory tab for a scheduled job.

#### Example 1:

```apex
String jobName = 'Optimization';

List<FSL.ScheduleJobsApi.GroupData> groupList = new List<FSL.ScheduleJobsApi.GroupData>();

FSL.ScheduleJobsApi.GroupData firstGroup = new FSL.ScheduleJobsApi.GroupData
    ('a0cSM0000000fEU', new List<String>{'0HhSM0000000S5x', '0HhSM0000000TbV0AU'});

FSL.ScheduleJobsApi.GroupData secondGroup = new FSL.ScheduleJobsApi.GroupData
    ('0', new List<String>{'0HhSM0000000RbJ'});

groupList.add(firstGroup);
groupList.add(secondGroup);

FSL.ScheduleJobsApi.GetJob(jobName).setTerritory(groupList);
```

#### Example 2:

```apex
String jobName = "Optimization";

// Get all service territory groups.
List<YourGroupType> All_ST_GROUPS = getAllGroupsFromAnotherSource();

List<FSL.ScheduleJobsApi.GroupData> groupList = new List<FSL.ScheduleJobsApi.GroupData>();

for (Integer i = 0; i < All_ST_GROUPS.size(); i++) {
    FSL.ScheduleJobsApi.GroupData groupData = new FSL.ScheduleJobsApi.GroupData(
        All_ST_GROUPS[i].policyId,
        new List<String> {
            All_ST_GROUPS[i].territoryIds
        }
    );
    // Add the created groupData to the list.
    groupList.add(groupData);
}

FSL.ScheduleJobsApi.GetJob(jobName).setTerritory(groupList);
```

