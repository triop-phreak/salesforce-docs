---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0fe7cbc51bc79f9f88925cc4c7700dc9dac7e79b9072391e5f3ba69beb298ecc
title: Create a Fund Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_create_a_fund_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_a_fund_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a12e3d2a0a364ecbe1da381df973496c6ea68eff4b4697835486941c38af5822
description: Fund templates determine whether the funds are anchored to a customer or customer-product combination.
products:
  - Consumer Goods
release: "264"
---
# Create a Fund Template

Fund templates determine whether the funds are anchored to a customer or customer-product combination.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d108408e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108408e66 ">To create a fund template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108408e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Fund Templates**.
2. Click **New**.
3. Enter a name and description for the template.
4. Select a sales organization.
5. For Sort, enter a number.
    
    During fund creation, the system shows fund templates in the order specified by this field. Templates with empty Sort field values appear first on the list. If two or more templates have the same or empty Sort field value, the system sorts them alphabetically in ascending order based on their description.
6. Select **Active**.
7. Select an anchor type.
    - To anchor funds to a customer, select **Customer**.
    - To anchor funds to a customer and a category or brand, select **Customer Product**.
8. If you selected Customer Product as the anchor type, select the product-level to use as the fund anchor.
9. Select the KPI set that applies to the fund.
    
    Only KPI sets with Usage as Funding are available for selection.
10. To enable filtering of KPI definitions in the RBF hierarchy grid, select a KPI subset.
11. For Actual RBF, select the KPI definitions that determine the actual value of rate-based funds.
12. For LE RBF, select the KPI definitions that determine the latest estimates for a rate-based fund.
13. For LE Volume, select the KPI definitions that determine the latest estimates for total volume.
14. For LE Revenue, select the KPI definitions that determine the latest estimates for total revenue.
15. Save your changes.