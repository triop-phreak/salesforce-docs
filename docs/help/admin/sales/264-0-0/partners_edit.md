---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3234980e66e9b2e3770cd9872d8d8d9ef8e0ff87575f27a4779a1e1fb6b078e0
title: Add Partner Relationships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/partners_edit.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.partners_edit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43773f03b449e381534756c065f80846ac74d31b9c727202fea1d49ab4592a34
description: The opportunity and account detail pages include a Partners related list for viewing and adding partner relationships.
products:
  - Sales Cloud
release: "264"
---
# Add Partner Relationships

The opportunity and account detail pages include a Partners related list for viewing and adding partner relationships.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, Salesforce Classic, and all versions of the
              Salesforce app</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>All</strong> Editions for orgs created before Summer
                ’09</p>
              <p style="margin-bottom:0;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>,
                <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
                Editions for orgs created in Summer ’09 and later
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14409e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14409e69 ">To add partners to an account:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14409e69 ">
              <p>Edit on accounts</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Read on opportunities</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14409e69 ">To add partners to an opportunity:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14409e69 ">
              <p>Read on accounts</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Edit on opportunities</p>
            </td>
          </tr>
        </tbody>
      </table>

To view account information for a specific partner, click the partner’s name in the Partners related list. If you don’t have permission to view a partner account, the account name still appears in the related list on the account or opportunity. However, you don’t have access to other information about that account.

1. In the Partners related list, click **New**.
2. On opportunities, you can choose a primary partner by selecting **Primary**. Partners marked as primary appear in opportunity reports.
3. In the Partner column, enter the name of an account. In Lightning Experience, you can add multiple partners at a time. In Salesforce Classic, you can also create an account by opening the lookup dialog and clicking **New**.
4. In the Role column, choose the role that the partner account plays in the account or opportunity.
    
    Remove a partner relationship by clicking **Delete** (Lightning Experience) or **Del** (Salesforce Classic) next to the partner. You can’t open partner records from the Partners related list in the new Salesforce mobile app.

If you change the account for an opportunity that has partners, all partners are deleted from the Partners related list.

Selecting a partner on an account or opportunity automatically creates a reverse partner relationship so that each account lists the other as a partner. The role you select is applied to the partner account; in the current account, the reverse role is applied.

Your Salesforce admin sets the available roles and the corresponding reverse roles.

Your admin can customize the columns displayed in the related list.