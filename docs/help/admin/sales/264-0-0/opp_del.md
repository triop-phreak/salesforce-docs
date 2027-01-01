---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a3b797e5d66c915c9bfbf981ea6cc19e4a16cdb986c1ff240e4b29e05703995
title: Things to Know About Deleting Opportunities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/opp_del.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.opp_del.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2b587033def6e340d33c11589c7465451f56427fc0ff92156cf79f6f8f854e3
description: Review considerations for deleting opportunities.
products:
  - Sales Cloud
release: "264"
---
# Things to Know About Deleting Opportunities

Review considerations for deleting opportunities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: all editions for orgs created before Summer ’09</p>
            <p style="margin-bottom:0;">Available in:
              <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>,
              <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for orgs
              created in Summer ’09 and later
            </p>
          </td>

        </tr>
      </tbody>
    </table>

## Who Can Delete Opportunities

You can delete an opportunity when you’re one of these users.

- A Salesforce admin
- The opportunity owner
- A user who is higher than the opportunity owner in the organization role hierarchy

You must also have the Delete permission on opportunities.

## How to Delete an Opportunity

![An opportunity record, with the dropdown menu highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/sales_core/sales_core_opportunities_delete.png)

To delete an opportunity, use the dropdown menu button to select **Delete**. The **Delete** option only appears if you have the proper permission.

## What Gets Deleted with an Opportunity

Deleting an opportunity also deletes these related records.

- Attachments
- Competitor strengths and weaknesses
- Contact roles
- Events
- Notes
- Partner relationships
- Quotes
- Quote line items
- Quote PDF files
- Spits
- Stage history
- Tasks

Deleting an opportunity doesn’t delete these related records.

- Accounts
- Contacts

## Recycle Bin

- Restore deleted opportunities from the Recycle Bin.
- Restoring opportunities from the Recycle Bin also restores their related items.