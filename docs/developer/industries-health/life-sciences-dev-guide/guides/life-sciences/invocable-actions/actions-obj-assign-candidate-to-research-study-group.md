---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77ba515f0d6092d7cb60fb4f1a436875cbfebf7ebb5018e99a5b608fa7a71a08
title: Assign Candidate to Research Study Group Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/invocable-actions/actions-obj-assign-candidate-to-research-study-group.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/actions-obj-assign-candidate-to-research-study-group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: feabd02b31ed612d48481eb12ae5b790349e40d211e7148f562489e607d91812
products:
  - Life Sciences
---

# Assign Candidate to Research Study Group Action

Assign candidates, enrolled in the clinical trials through randomization to research study comparison groups.

This action is available in API version 61.0 and later.

## Special Access Rules

The Assign Candidate to Research Study Group action is available in Enterprise and Unlimited Editions with Life Sciences Cloud and the Participant Enrollment Add-On license. Additionally, the org must be enabled with Research Study Randomization.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/assignCndtToResearchStudyGroup`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`researchStudy​CandidateId`|string|Required. <br/>ID of the research study candidate record that’s randomly assigned to a research study comparison group.|

## Outputs

The `researchStudyComparisonGroupId` parameter is shown in the response body only if one of these conditions is met.

-   The _DoesAsgnCandidatesToGroups_ field on the ResearchStdyRandomization object is set to `false`.
-   The _DoesAsgnCandidatesToGroups_ field is set to `true` and the user has access to the ResearchStdyCmprGroupCndt object.

|Output|Type|Description|
|------|----|-----------|
|`candidateAllocation​SourceId`|string|ID of the context object or process that’s used to determine the group to assign a candidate to.|
|`researchStudy​ComparisonGroupId`|string|ID of the research study comparison group that’s assigned to a candidate.|

## Example

**POST**

This sample request is for the Assign Candidate to Research Study Group action.


```nolang
{
  "inputs": [
    {
      "researchStudyCandidateId": "7evxx00000000cjAAA"
    }
  ]
}
```

This sample response is for the Assign Candidate to Research Study Group action.


```nolang
[
  {
    "actionName": "assignCndtToResearchStudyGroup",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outputValues": {
      "researchStudyComparisonGroupId": "1F0xx0000004CSPCA2",
      "candidateAllocationSourceId": "1LtSG0000002P8n"
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

**See Also**  


-   [*Salesforce Help*: Enable Participant Management](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_enable_participant_management.htm&type=5)

-   [*Salesforce Help*: Anonymize Participant Allocation Using Randomization](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_using_randomization.htm&type=5)

