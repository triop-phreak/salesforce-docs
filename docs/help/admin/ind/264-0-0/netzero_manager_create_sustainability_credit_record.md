---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c8969b5827f219710771057f1b099e6c735a60efa4e2e10199eff8cfccb257a
title: Create a Sustainability Credit Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_sustainability_credit_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_sustainability_credit_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c594d1e7e745069d172e2094ecd48267ae43ec149c3969348414aab92cac792
description: Create a record for all sustainability credits, or carbon credits, that are a part of a sustainability purchase. Sustainability credits can be one of a variety of instruments used in proving positive environmental benefits, such as carbon credits, renewable energy certificates, and so on. Currently, Net Zero Cloud supports accounting for carbon credits only.
products:
  - Net Zero
release: "264"
---
# Create a Sustainability Credit Record

Create a record for all sustainability credits, or carbon credits, that are a part of a sustainability purchase. Sustainability credits can be one of a variety of instruments used in proving positive environmental benefits, such as carbon credits, renewable energy certificates, and so on. Currently, Net Zero Cloud supports accounting for carbon credits only.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25732e75">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25732e75 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25732e75 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Sustainability Credits, click **New**.
2. Enter the name of the sustainability credit item.
3. Select a carbon credit project record that's associated with the sustainability credits; or create a carbon credit project record.
4. Select the status of the sustainability credit. Only sustainability credits in Retired status can be allocated.
5. Select a sustainability purchase record that's associated with the purchase of sustainability credits; or create a sustainability purchase record.
6. Select the date when the credits were issued and the date when the credits were retired from the registry. Ensure that the retired date is greater than the issuance date.
7. Select the name of the organization responsible for facilitating the supply of carbon credits; or create a supplier record.
8. Enter the year when the sustainability credits were issued.
9. Enter the credits that were purchased by the organization.
10. Select the unit of measure for the credits.
11. Enter the cost of the credits for each unit of emissions.
12. Enter the date when the sustainability credits were purchased.
13. Enter information for any optional fields.
14. Save your changes.