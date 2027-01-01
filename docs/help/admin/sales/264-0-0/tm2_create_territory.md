---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e225b972f80ad64328baff420e10b0dba02c09b8c37dff101ce5970722e1e27
title: Create Territories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tm2_create_territory.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tm2_create_territory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbeb32e94581db44f9291b702c8ed1de17d3948e9d4e41267db3508279dd5209
description: Build your company’s territory model when you create territories that appear on the model’s hierarchy in Sales Territories.
products:
  - Sales Cloud
release: "264"
---
# Create Territories

Build your company’s territory model when you create territories that appear on the model’s hierarchy in Sales Territories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic for some features and Lightning Experience for all features</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16859e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16859e73 ">To create territories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16859e73 ">
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Territories</p>
            </td>

          </tr>
        </tbody>
      </table>

1. On the Territory Models page in Setup, click **View Hierarchy** next to the territory model where you want to create the territory.
2. To show the model’s territory hierarchy, including any territories, select **Tree View**.
3. To create a top-level territory, hover over the territory model name and click **Create Territory**. To create a child territory from an existing territory, hover over the territory name and click **Create Territory**.
4. On the New Territory page, define the territory: give it a meaningful label, and choose its territory type. If the territory requires different user access for accounts, leads, and opportunities than the default user access for those records, define the territory’s user access levels.
    
    Access levels depend on a territory’s parent in the territory hierarchy. For example, San Francisco (view opportunities) is a child territory of California (view and edit opportunities). A team member assigned to California gets view access to San Francisco opportunities, but not view and edit.
5. Save your changes.

#### See Also

- [How Do Permissions for Territories Affect Feature and Data Access?](https://help.salesforce.com/s/articleView?id=sales.tm2_how_access_permissions_work.htm&release=264.0.0&type=5 "Anticipate how permissions for Sales Territories affect administration and provide access to records and data.")
- [_Designing Record Access for Enterprise Scale_: Group Membership Locking](https://developer.salesforce.com/docs/atlas.en-us.draes.meta/draes/draes_group_membership_locking.htm)