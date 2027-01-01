---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 131293e99ef1571e527f62fed11731d1d77faf0d93806f038ecae81bc399a37a
title: Offline Records Syncing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_plus_offline_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_offline_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8632623640f7304455055cb236dccaf336018249c1e5eacd9fd0dfc4eca04f26
description: You can create records while offline and then sync them when back online.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Offline Records Syncing

You can create records while offline and then sync them when back online.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/images/icon_important.png)

Important Offline capabilities are no longer available with new Salesforce Mobile App Plus contracts as of July 31, 2026. If you currently use offline capabilities, you can continue using and renewing them with your contract.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Offline available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2120e55">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2120e55 ">To use Mobile Offline</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2120e55 ">Mobile Offline for Salesforce Mobile App Plus</td>

        </tr>
      </tbody>
    </table>

LWCS that you build can:

- Import and use the offline-capable `createRecord` from `lightning/uiRecordApi`.
- Use `lightning-record-edit-form` as in the Starter Kit example.

If you have an LWC quick action that is named `<objectApiName>.create`, the Offline App gives it special treatment. It includes that Object in a list that appears when the “+” button in the top right of the screen is tapped.

For example, in the starter kit, there’s an `Account.create` quick action that points to the `createAccountRecord` LWC. When the “+” is tapped, Account appears as an option for a record to create.

Whether a user is offline or online, records created with this approach are created as local drafts, which are then synced to your org when the device is online. If the device is offline, pending new and edited records are saved as drafts in a queue.

## What are drafts?

When records are created, updated, or deleted in the Offline App, each data change is recorded as a “draft” and queued to be synced back to your org. This draft process happens whether the mobile device is online or offline. When online, the app syncs drafts immediately. Otherwise, syncing resumes when the device comes back online.

When online with a good network connection, there’s no visible difference between directly editing records in the standard Salesforce Mobile App experience and syncing changes via drafts using the Offline App.

Drafts are typically created by either using a `<lightning-record-form>` to create or update a record, or by explicitly calling the `@wire` adapters for `createRecord`, `updateRecord`, or `deleteRecord`.

## How are drafts synced?

When a network connection is restored, the draft queue activates and attempts to sync draft records in the same order in which they were created. Changes in a draft record are applied at the time the draft is synced to the Salesforce service. This process applies to system-maintained fields such as created and last modified dates, and can affect other behavior, such as features implemented in triggers. Where it’s important to preserve data specific to actions performed on the mobile client itself, Salesforce captures that data in custom fields at the time of draft record creation, modification, and deletion.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/images/icon_note.png)

Note Drafts are synced without detecting version or conflicts with data on the server. When a draft conflicts with other edits on the server, the result can depend on when the mobile user comes back online and syncs the draft. The last change to be applied to the service always wins.