---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f684da0203056fb6ba3991ffdf3347aa8487142e106e920b5f8347950dad3b75
title: Manufacturing Cloud Mappings for Rebate Claim
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_datastream_rebate_claim.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_datastream_rebate_claim.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89bbfac98c83b2b2e7901041a39ab754ca8f9d6a8948be2bad13826f3eaa0c9b
description: These data mappings are for the Rebate Claim data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about rebate claims that partners and distributors make, and use this information to calculate rebates. You can customize the mappings to meet your needs.
products:
  - Manufacturing
release: "264"
---
# Manufacturing Cloud Mappings for Rebate Claim

These data mappings are for the Rebate Claim data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about rebate claims that partners and distributors make, and use this information to calculate rebates. You can customize the mappings to meet your needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

Here are the default mappings for the data stream.

  
| Data Model Object Field | Data Model Object Field Type | Corresponding Source Object Field |
| --- | --- | --- |
| Approved Amount | Number | Approved Amount |
| Calculated Amount | Number | Calculated Amount |
| Claim Amount | Number | Claim Amount |
| Claim Type | Text | Claim Type |
| Description | Text | Description |
| Processing Status Message | Text | Processing Status Message |
| Product | Text | Product ID |
| Product Code | Text | Product Code |
| Quantity | Number | Quantity |
| Rebate Claim Id | Text | Rebate Claim ID |
| Sale Unit Price | Number | Sale Price Per Unit |
| Total Adjustment Amount | Number | Total Adjustment Amount |
| Vehicle | Text | Vehicle ID |