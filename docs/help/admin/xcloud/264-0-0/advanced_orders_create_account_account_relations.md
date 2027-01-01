---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 054442f063fab9b199f37ade0344811772c7508bf4eee9fb7bd68ce8759eeeef
title: Create Account Account Relations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/advanced_orders_create_account_account_relations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_account_account_relations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 549ba8cacd403ea3b3941e4275fcc9068f49e331e6a412d0a6df154e6acda21c
description: Create Account Account Relation (AccountAccountRelation) records to link a customer account to its specific partner accounts, such as Bill To, Ship To, Payer, or Wholesaler or Broker fulfillment accounts.
release: "264"
---
# Create Account Account Relations

Create Account Account Relation (AccountAccountRelation) records to link a customer account to its specific partner accounts, such as Bill To, Ship To, Payer, or Wholesaler or Broker fulfillment accounts.

### Required Editions

During order capture, the engine evaluates active Account Account Relation records that match the order's Internal Organization Unit (IOU) to automatically prepopulate partner fields and validate fulfillment accounts.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_editions_permissions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a></p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4599e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4599e79 ">To create Account Account Relation records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4599e79 ">Order Capture for Manufacturing</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Account Account Relations**.
2. Click **New**.
3. Specify the primary account details.
    
    - **Account (Source Account)**: Select the main customer account placing the order.
    - **Related Account**: Select the partner account (for example, the specific Wholesaler, Ship To, Bill To, or Payer account).
4. Assign the role relationship.
    
    - **Party Role Relation**: Select the party role relationship record (created in the previous step) that classifies this relationship (for example, Customer - Wholesaler or Customer - Ship To).
5. Set operational scoping and flags.
    
    - **Internal Organization Unit**: Select the IOU to scope this relationship to a specific market unit.
    - **Is Primary**: Select this checkbox if this is the primary partner account for this role type within the selected IOU. Order capture automatically selects primary relationships first when populating transaction headers.
6. Define active validity dates.
    
    - **Start Date** and **End Date**: Set the date range during which this account relationship is active.
7. Click **Save**.