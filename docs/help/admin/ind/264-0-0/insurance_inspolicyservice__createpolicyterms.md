---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c7357dfcd5e0c458b92a1d7e02e8be6e092fcae711f62884b629e4c3f2f9d2f
title: InsPolicyService:createPolicyTerms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicyservice__createpolicyterms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createpolicyterms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0b4b5ec07b0a3909026716689687ca3e8d8281bc7dbe6dba37eefe287836b18
description: Create policy terms in the AssetTerm__c or InsurancePolicyTerm__c (for Salesforce FSC) object for all the power attributes at the Policy and PolicyCoverage level. A power attribute is an attribute that has an attribute class, attribute scope, applicable item, and applicable actions.
products:
  - Insurance
release: "264"
---
# InsPolicyService:createPolicyTerms

Create policy terms in the **AssetTerm\_\_c** or **InsurancePolicyTerm\_\_c** (for Salesforce FSC) object for all the power attributes at the Policy and PolicyCoverage level. A power attribute is an attribute that has an attribute class, attribute scope, applicable item, and applicable actions.

Class: `InsPolicyService`

Method: `createPolicyTerms`

## How It Works

1. The service receives the **assetId** as input.
2. The service retrieves all the power attributes assigned at the policy level and policy coverage level.
3. Depending on the assetID input, the service creates the policy terms in the **AssetTerm\_\_c** or **InsurancePolicyTerm\_\_c** object for the power attributes. If assetID is an ID of InsurancePolicy object, the policy terms are created in **InsurancePolicyTerm\_\_c** object, else the policy terms are created in **AssetTerm\_\_c** object.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d180859e105">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d180859e111">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d180859e105 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">assetId</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d180859e111 ">
              <p>Required</p>
              <p style="margin-bottom:0;">Asset (policy) Ids</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d180859e105 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">scopes</strong>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d180859e111 ">
              <p>Optional</p>
              <p>Comma-separated string, or a string list for which the power attribute is applicable. It works as a filter. If you specify the scopes parameter, the service creates only the attributes of the given scopes. Possible values include:</p>
              <ul>
                <li>
                  <p>
                    <strong class="uicontrol">Policy</strong>
                  </p>
                </li>

                <li>
                  <p>
                    <strong class="uicontrol">Policy Coverage</strong>
                  </p>
                </li>

                <li>
                  <p>
                    <strong class="uicontrol">Claim</strong>
                  </p>
                </li>

                <li>
                  <p>
                    <strong class="uicontrol">Claim Coverage</strong>
                  </p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's the format of the input JSON:

```
{ 
   "assetId":"",
   "scopes":""
}
```

See the following example of input JSON.

```
{ 
   "assetId":"02i6g000000h3T6AAI"
}
```

## Output JSON

Here's the format of the output JSON:

```
{  
   "policyTermCreationErrors": {},
   "policyTermIds": []
   "inactivatedPolicyTerms": []
}
```

See the following example of output JSON.

```
{
  "policyTermCreationErrors": {
    "a3w6g000000TxurAAC_COLLISION": "Invalid decimal: No Coverage"
  },
  "policyTermIds": [
    "a5X6g000001LeUUEA0",
    "a5X6g000001LeUVEA0",
    "a5X6g000001LeUWEA0",
    "a5X6g000001LeUXEA0",
    "a5X6g000001LeUYEA0",
    "a5X6g000001LeUZEA0"
  ]
  "inactivatedPolicyTerms": [
    "a5X6g000001LeUVEA0"
  ]
}
```

## Results Description

**fieldInfo** Detailed information about the Policy fields

**policyVersions** A list of policies for comparison