---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6014ed78679bed8bc73c6c061ab2ac7d8a23e4fba53f1e367c99f72a3c0e2b79
title: Account History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/account_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.account_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54453b7d1a924c7244b150a43d9a3a2f9bd2d2678b7f5f1329d22b3634be5248
description: Use the Account History related list on an account detail page to track the changes to the account.
products:
  - Sales Cloud
release: "264"
---
# Account History

Use the Account History related list on an account detail page to track the changes to the account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Business accounts available in: <strong>All</strong> Editions except
              <strong>Database.com</strong>
            </p>
            <p style="margin-bottom:0;">Person accounts available in <strong>Enterprise</strong>,
              <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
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
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d8984e77">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8984e77 ">To view accounts:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8984e77 ">Read on accounts</td>

        </tr>
      </tbody>
    </table>

Any time a user modifies any of the standard or custom fields whose history is set to be tracked on the account, a new entry is added to the Account History related list. For person accounts, this addition includes any relevant contact fields that are set to be tracked. All entries include the date, time, nature of the change, and who made the change. Modifications to the related lists on the account are not tracked in the account history.

#### See Also

- [Field History Tracking](https://help.salesforce.com/s/articleView?id=xcloud.security_field_history_tracking.htm&type=5&language=en_US)