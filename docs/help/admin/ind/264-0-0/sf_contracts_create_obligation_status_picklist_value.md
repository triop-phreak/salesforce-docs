---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 843d42560704bbc46ea8fe912225e818d32dca26d4bcd57a95d3c5191d2f3123
title: Create Obligation Status Picklist Value
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_obligation_status_picklist_value.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_obligation_status_picklist_value.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 735af1531e09fd6e5aa4016240a1142a246f30d9f21bffe7076c174110d31804
description: The default obligation statuses are Compliant, Non-Compliant, and At Risk. Configure additional custom obligation statuses. These custom obligation statuses are available when you create and update any obligation.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create Obligation Status Picklist Value

The default obligation statuses are Compliant, Non-Compliant, and At Risk. Configure additional custom obligation statuses. These custom obligation statuses are available when you create and update any obligation.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">USER PERMISSIONS NEEDED</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">To create a custom obligation status:</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">CLM Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Click **Setup** | **Object Manager**.
2. In the Quick Find box, enter Obligation, and then select **Obligation** | **Field & Relationships**.
3. In **Status Picklist Values**, click **New**.
4. Enter a new obligation status value.
    
    For example, Renewed.
5. Save your changes.

**See Also**

[Default Obligation Values](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_default_obligation_values.htm&release=264.0.0&type=5 "The default obligation management includes predefined states, status and supported obligation parties for obligations.")