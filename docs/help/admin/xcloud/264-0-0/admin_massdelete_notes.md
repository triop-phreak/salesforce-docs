---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aaa0cc273ad0d9157c52fc4b0d86522d6205584c69382023570ac27fd901dc76
title: Notes on Using Mass Delete
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_massdelete_notes.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_massdelete_notes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3880dc24502f11a89b5ac6059bc6ee478a3622a154db7fec3b99a57d4f0afb22
description: "Consider the following when using mass delete:"
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Notes on Using Mass Delete

Consider the following when using mass delete:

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
            <p>Available in: <strong>All</strong> Editions</p>
            <p style="margin-bottom:0;">This feature is only available in
              <strong>Database.com</strong> via the API. You can only mass delete records of custom objects in
              <strong>Database.com</strong>.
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
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d153347e69">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153347e69 ">To mass delete data:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153347e69 ">Modify All Data</td>

        </tr>
      </tbody>
    </table>

## General Notes About Mass-Deleting

- You can delete up to 250 items at one time.
- When you delete a record, any associated records that display on that record’s related lists are also deleted.
- Only reports in public report folders can be mass-deleted.
- You can’t mass-delete reports that are attached to dashboards, scheduled, or used in reporting snapshots.

## Notes About Mass Delete for Sales Teams

- You can’t delete partner accounts that have partner users.
- Products on opportunities cannot be deleted, but they can be archived.
- When you mass-delete products, all related price book entries are deleted with the deleted products.
- When you delete activities, any archived activities that meet the conditions are also deleted.
- When you delete activities, requested meetings aren’t included in the mass-delete until they are confirmed and automatically converted to events.
- When you delete recurring events, their child events are not displayed in the list of possible items to delete, but they are deleted.

## Notes About Mass Delete for Service Teams

- Accounts and contacts associated with cases cannot be deleted.
- Contacts enabled for Self-Service, and their associated accounts, cannot be deleted.
- Deleting a master solution does not delete the translated solutions associated with it. Instead, each translated solution becomes a master solution.
- Deleting a translated solution removes the association with its master solution.