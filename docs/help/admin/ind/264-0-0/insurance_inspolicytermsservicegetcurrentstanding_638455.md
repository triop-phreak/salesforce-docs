---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc5e3a139e588ce5ce8cf9bd37b6900b3ed64d5207405f9f259da6525c178652
title: InsPolicyTermsService:getCurrentStanding
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicytermsservicegetcurrentstanding_638455.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicytermsservicegetcurrentstanding_638455.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8420d3e546fe67c43af5e112cddf88a095e5c25e6db1ece0db5911ae6415cfb7
description: Use this service to get a list of amounts that represent the current standing of the policy terms associated with a policy or a claim.
products:
  - Insurance
release: "264"
---
# InsPolicyTermsService:getCurrentStanding

Use this service to get a list of amounts that represent the current standing of the policy terms associated with a policy or a claim.

`Class`: `InsPolicyTermsService`

`Method`: `getCurrentStanding`

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

This service populates the Policy Term Current Standings for both the Policy and Claim pages. To configure the policy terms standings on the insurance claim record page, use the Vlocity Policy Terms Standing LWC. To configure the policy terms standings with a capability to filter the coverage details based on the `insuredId` on the insurance policy record page, use the Policy Terms Standing - Insurance Policy View component.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important

With the Summer '21 release, the same service supports Salesforce FSC Claim Data Models to display the consumed power attributes.

## How It Works

1. The service takes an object Id, which can be any of these values: policy Id, claim Id, policyCoverageId, policyParticipantId, or policyAssetId.
2. The service takes an optional `viewOption` node.
    
    1. If the objectId is policyId, the service takes either of these two options:
        
        1. `showAllPolicyCoverage`
        2. `showPolicyLevelTermsOnly`
    2. If the objectId is claimId, the service takes either of these two options:
        
        1. `showAllPolicyCoverages`
        2. `showOpenClaimPolicyCoverages`
3. Returns a list of policy terms associated with the objectId. The name created for this node depends on the attribute class and attribute scope of the given policy term.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d213164e170">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d213164e176">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d213164e170 ">
              <p style="margin-bottom:0;">
                <code>objectId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d213164e176 ">
              <p>Required.</p>
              <p>The ID to fetch the current standing of the policy terms. </p>
              <p>Possible values: </p>
              <ul>
                <li>
                  <p>
                    <code>policyId</code>
                  </p>
                </li>

                <li>
                  <p>
                    <code>claimId</code>
                  </p>
                </li>

                <li>
                  <p>
                    <code>policyCoverageId</code>
                  </p>
                </li>

                <li>
                  <p>
                    <code>policyParticipantId</code>
                  </p>
                </li>

                <li>
                  <p><code>policyAssetId</code>.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d213164e170 ">
              <p style="margin-bottom:0;">
                <code>viewOption</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d213164e176 ">
              <p>Optional.</p>
              <p>Scenario 1: When objectId is <code>claimId</code>, the possible values are: </p>
              <ul>
                <li>
                  <p>
                    <code>showAllPolicyCoverages</code>
                  </p>
                  <p>Show all policy term current standings regardless of whether the policy has open claim coverages.​​</p>
                </li>

                <li>
                  <p>
                    <code>showOpenClaimPolicyCoverages</code>
                  </p>
                  <p>Show policy term current standings with open claim coverages only. In Claim view, show all policy or claim scope policy terms, regardless of whether there's an open claim coverage. The default option when the objectId is <code>claimId</code>. </p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d213164e176 ">
              <p>Scenario 2: When objectId is <code>policyId</code>, the possible values are: </p>
              <ul>
                <li>
                  <p>
                    <code>showAllPolicyCoverages</code>
                  </p>
                  <p>Show all policy terms for the root insurance policy and all the policy coverages. The default option when the objectId is <code>claimId</code>. </p>
                </li>

                <li>
                  <p>
                    <code>showPolicyLevelTermsOnly</code>
                  </p>
                  <p>Show all policy term current standings with Policy scope and Policy Coverage scope without any Policy Participant and Policy Asset associated with it. </p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's the format of the sample input JSON:

```
{ 
   "objectId": <Id>
}
```

Here's a sample input JSON:

```
{ 
   "objectId":"a2b5w000006SBY9AAO"
}
```

## Output JSON

Here's the format of the sample output JSON:

```
{ 
   "currentStanding": [
    {
      <String:Policy Term Name>: {
        "predictedRemainingValue": <Decimal>,
        "pendingValue": <Decimal>,
        "usedValue": <Decimal>,
        "remainingValue": <Decimal>,
        "initialValue": <Decimal>,
        "dataType": <Text>,
        "insurancePolicyCoverageName": <Text>,
        "insuredItemId": <Id>,
        "insuredPartyId": <Id>,
        "assetCoverageId": <Id>,
        "assetId": <Id>,
        "attributeScope": <Text>,
        "attributeClass": <Text>,
        "assetTermName": <Text>,
        "assetTermId": <Id>,
        "claimId": <Id>,
        "claimCoverageIds": [<List of Ids>]
      }
    }
  ]
}
```

How the policy term name is constructed depends on how the power attribute is set up. Here are some examples of different configurations that create different policy term names.

Policy Term Name: General Contents Policy Limit

Attribute Class: Limit - Currency

Attribute Scope: Policy Output

Name: General Contents Policy Limit

```
{ 
   "currentStanding": [
    {
        "General Contents Policy Limit": {
            "predictedRemainingValue": 500,
            "pendingValue": 0,
            "usedValue": 0,
            "remainingValue": 500,
            "initialValue": 500,
            "dataType": "currency",
            "insurancePolicyCoverageName": "Lab",
            "insuredPartyId": null,
            "insuredItemId": null,
            "assetCoverageId": "a3u3j00000HyNvYAAV",
            "assetId": "02i3j00000KhumpAAB",
            "attributeScope": "Policy",
            "attributeClass": "Limit",
            "assetTermName": "General Contents Policy Limit",
            "assetTermId": "a5N3j000000XnVtEAK"
        }
    }
  ]
}
```

Policy Term Name: General Contents Policy Coverage Limit

Attribute Class: Limit - Currency

Attribute Scope: Policy Coverage Output

Name: General Contents Policy Coverage Limit - Sample Insured

```
{ 
   "currentStanding": [
    {
        "General Contents Policy Coverage Limit - Sample Insured": {
            "predictedRemainingValue": 500,
            "pendingValue": 0,
            "usedValue": 0,
            "remainingValue": 500,
            "initialValue": 500,
            "dataType": "currency",
            "insurancePolicyCoverageName": "Outpatient",
            "insuredPartyId": "0ao8c000000PnSqAAK",
            "insuredItemId": null,
            "assetCoverageId": "a3u3j00000HyNvYAAV",
            "assetId": "02i3j00000KhumpAAB",
            "attributeScope": "Policy Coverage",
            "attributeClass": "Limit",
            "assetTermName": "General Contents Policy Coverage Limit",
            "assetTermId": "a5N3j000000XnVtEAK"
        }
    }
  ]
}
```

Policy Term Name: General Contents Claim Limit

Attribute Class: Limit - Currency

Attribute Scope: Claim Output Name: General Contents Claim Limit

```
{ 
   "currentStanding": [
    {
        "General Contents Claim Limit": {
            "predictedRemainingValue": 500,
            "pendingValue": 0,
            "usedValue": 0,
            "remainingValue": 500,
            "initialValue": 500,
            "dataType": "currency",
            "insurancePolicyCoverageName": "Lab",
            "insuredPartyId": null,
            "insuredItemId": null,
            "assetCoverageId": "a3u3j00000HyNvYAAV",
            "assetId": "02i3j00000KhumpAAB",
            "attributeScope": "Claim",
            "attributeClass": "Limit",
            "assetTermName": "General Contents Claim Limit",
            "assetTermId": "a5N3j000000XnVtEAK",
            "claimId": "a4X3j0000001gUPEAY",
            "claimCoverageIds": ["a5G3j000000YGYwEAO"]
        }
    }
  ]
}
```

Policy Term Name: General Contents Claim Coverage Limit

Attribute Class: Limit - Currency

Attribute Scope: Claim Coverage Output

Name: General Contents Claim Coverage Limit - Test Party (Joan Smith)

```
{ 
   "currentStanding": [
    {
      "General Contents Claim Coverage Limit - Test Party (Joan Smith)": {
            "predictedRemainingValue": 500,
            "pendingValue": 0,
            "usedValue": 0,
            "remainingValue": 500,
            "initialValue": 500,
            "dataType": "currency",
            "insurancePolicyCoverageName": "Lab",
            "insuredPartyId": null,
            "insuredItemId": null,
            "assetCoverageId": "a3u3j00000HyNvYAAV",
            "assetId": "02i3j00000KhumpAAB",
            "attributeScope": "Claim Coverage",
            "attributeClass": "Limit",
            "assetTermName": "General Contents Claim Coverage Limit",
            "assetTermId": "a5N3j000000XnVtEAK",
            "claimId": "a4X3j0000001gUPEAY",
            "claimCoverageIds": ["a5G3j000000YGYwEAO"]
        }
    }
  ]
}
```

Policy Term Name: Data Cov Claim Coverage Count

Attribute Class: Limit - Scope Count

Attribute Scope: Policy Coverage Output

Name: Data Cov Claim Coverage Count

```
{ 
   "currentStanding": [
    {
        "Data Cov Claim Coverage Count": {
            "predictedRemainingValue": 3,
            "pendingValue": 1,
            "usedValue": 1,
            "remainingValue": 4,
            "initialValue": 5,
            "dataType": "number",
            "insurancePolicyCoverageName": "Lab",
            "insuredPartyId": null,
            "insuredItemId": null,  
            "assetCoverageId": "a3u3j00000HyNvVAAV",
            "assetId": "02i3j00000KhumpAAB",
            "attributeScope": "Claim Coverage",
            "attributeClass": "ScopeCountLimit",
            "assetTermName": "Data Cov Claim Coverage Count",
            "assetTermId": "a5N3j000000XnVqEAK",
            "claimId": "a4X3j0000001gUPEAY",
            "claimCoverageIds": ["a5G3j000000YGYwEAO"]
          }
    }
  ]
}
```