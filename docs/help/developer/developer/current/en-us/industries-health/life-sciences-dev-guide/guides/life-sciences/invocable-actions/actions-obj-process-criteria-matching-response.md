---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1be08a1a8c49f7ed10f7b95cc31d28c84e0362a28d60471b1a415f38f397629
title: Process Criteria Matching Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/invocable-actions/actions-obj-process-criteria-matching-response.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/actions-obj-process-criteria-matching-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1df47e0aa9f68c718a4c6a6a060ac329f301a3e7c863c1edcfe8b140cbab2466
products:
  - Life Sciences
---

# Process Criteria Matching Response

Parses a GPT-generated JSON response to evaluate each inclusion and exclusion criterion for a given Research Study Candidate, determining whether each criterion is matched or not. This action stores the GPT response in the Care Program Enrollment Evaluation Result entity and computes the number of matched inclusion criteria and exclusion criteria, returning these counts as output.

This action is available in API version 62.0 and later.

## Special Access Rules

The Assign Candidate to Research Study Group action is available in Enterprise and Unlimited Editions with Life Sciences Cloud and the Participant Enrollment Add-On license. Additionally, the org must be enabled with Research Study Randomization.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/processCriteriaMatchingResp`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`researchStudy​CandidateId`|string|Required <br/>ID of the research study candidate for which GPT response is received.|
|`gptResponse`|string|Required <br/>GPT Response of PromptTemplate Invocable action will be input to this action.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`matchedInclusionCount`|string|Number of inclusion criteria matched.|
|`matchedExclusionCount`|string|Number of exclusion criteria matched.|

## Example

**POST**

This sample request is for the Process Criteria Matching Response action.


```nolang
{
    "inputs": [
        {
            "researchStudyCandidateId": "7evxx0000000001AAA",
            "gptResponse": {
                "EligibilityResponse": [
                    {
                        "Id": "0bkxx0000000001AAA",
                        "EligibilityCriteria": "Adult SARI patients with 2019-ncov infection confirmed by PCR",
                        "Result": "Unknown",
                        "Reason": "No information provided"
                    },
                    {
                        "Id": "0bkxx000000001dAAA",
                        "EligibilityCriteria": "Age < 78",
                        "Result": "Match",
                        "Reason": "Patient is 50 years old."
                    },
                    {
                        "Id": "0bkxx000000003FAAQ",
                        "EligibilityCriteria": "Pregnant",
                        "Result": "Not Match",
                        "Reason": "Patient is male."
                    },
                    {
                        "Id": "0bkxx000000004rAAA",
                        "EligibilityCriteria": "Allergic to Gluten",
                        "Result": "Match",
                        "Reason": "Patient has Gluten Allergy."
                    }
                ]
            }
        }
    ]
}
```

This sample response is for the Process Criteria Matching Response action.


```nolang
{
  "inclusionCriteriaMatchCount": 1,
  "exclusionCriteriaMatchCount": 1
}
```

