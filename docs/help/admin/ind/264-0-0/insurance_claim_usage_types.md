---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8988a0801d6b2f9b937a3f0fe48ba17b1d0620527afe814bb220846b2efac6e
title: Claim Credit Usage Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_usage_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_usage_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b8e7f6f3a6cf0ae286d8519fe9aab87483e53877c9b4c78456b35c8a9101d49
description: Use of Insurance Claims Management impacts the consumption of credits used for billing in these usage types.
products:
  - Insurance
release: "264"
---
# Claim Credit Usage Considerations

Use of Insurance Claims Management impacts the consumption of credits used for billing in these usage types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d178560e60">usage type</th>
        <th class="slds-cell-wrap" scope="col" id="d178560e63">description</th>
        <th class="slds-cell-wrap" scope="col" id="d178560e66">notes</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="usage type" headers="d178560e60">Claim intake</td>
        <td class="slds-cell-wrap" data-label="description" headers="d178560e63">Tracks credits used for Claims First Notice of Loss (FNOL)</td>
        <td class="slds-cell-wrap" data-label="notes" headers="d178560e66">One credit is used whenever any of the following actions occur:<ul>
            <li>Create a claim by using the FNOL process</li>

            <li>Invoke the Create Claim API</li>

          </ul>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="usage type" headers="d178560e60">Claim processing</td>
        <td class="slds-cell-wrap" data-label="description" headers="d178560e63">Tracks credits used for Claims processing</td>
        <td class="slds-cell-wrap" data-label="notes" headers="d178560e66">One credit is consumed whenever any of the following actions occur: <ul>
            <li>Click <strong class="uicontrol">Add Expense</strong> on the Claims Financials page</li>

            <li>Click <strong class="uicontrol">Add Loss</strong> on the Claims Financials page</li>

            <li>Invoke the Create Claim Coverage Payment Detail API</li>

          </ul>
        </td>
      </tr>
    </tbody></table>

Claim Credits usage isn’t reported in Digital Wallet. Your usage statement will be sent via email on a monthly basis. For details about how the Claim Credits usage type is billed, see the Claims Rate Card. For more information on how usage is billed, refer to your contract or contact your account executive.