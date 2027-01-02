---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38a8fe9fd99ec8394bea5a8bce250e5bb8686456f6fca7b9061d5a869d42d862
title: Generate Research Study Blocks Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/invocable-actions/actions-obj-generate-research-study-blocks.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/actions-obj-generate-research-study-blocks.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84fed2a013f12c2b528bcd7cc4269d4bef834e0625185d763a4168d9fd310cd9
products:
  - Life Sciences
---

# Generate Research Study Blocks Action

Generate research study randomization block records to link each block with a specific research study comparison group by using the randomization process.

The Generate Research Study Blocks action generates blocks during the design time to verify the randomized assignment of groups and to test the required block multipliers.

This action is available in API version 61.0 and later.

## Special Access Rules

The Generate Research Study Blocks action is available in Enterprise and Unlimited Editions with Life Sciences Cloud and the Participant Enrollment Add-On license. Additionally, the org must be enabled with Research Study Randomization.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/generateResearchStudyBlocks`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`researchStudy​RandomizationId`|string|Required.<br/>ID of the research study randomization record that you want to generate the blocks for.|
|`researchStudy​TargetCandidateCount`|integer|Required. <br/>Number of candidates that you want to generate the blocks for.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`researchStudy​RandomizationBlockIds`|string|List of generated research study randomization block IDs.|

## Example

**POST**

This sample request is for the Generate Research Study Blocks action.


```nolang
{
  "inputs": [
    {
      "researchStudyRandomizationId": "1Rdxx0000004CguCAE",
      "researchStudyTargetCandidateCount": 10
    }
  ]
}
```

This sample response is for the Generate Research Study Blocks action.


```nolang
[
  {
    "actionName": "generateResearchStudyBlocks",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outputValues": {
      "researchStudyRandomizationBlockIds": [
        "1Mtxx0000004CLw",
        "1Mtxx0000004CLx",
        "1Mtxx0000004CLy"
      ]
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

**See Also**  


-   [*Salesforce Help*: Enable Participant Management](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_enable_participant_management.htm&type=5)

-   [*Salesforce Help*: Enroll Participants Using Block Generation](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_create_using_block_generation.htm&type=5)

