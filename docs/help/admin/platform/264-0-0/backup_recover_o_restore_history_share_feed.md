---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b68480984ed713b0beb504486f2828599646afc866cbb39aaeca7f2b87086543
title: Salesforce History, Share, and Feed Items Restoration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_restore_history_share_feed.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_restore_history_share_feed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d150d9454f62dc0406baf60ee2646a48635472628a1219060d8778c2546006e
description: Restoring Salesforce history, share, and feed items helps to maintain a consistent, compliant, and fully functional Salesforce environment after any data recovery operations. In the event of data loss or corruption, restoring share and feed items helps maintain data integrity and sharing rules, while history tables are backed up for investigative and audit value.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Salesforce History, Share, and Feed Items Restoration

Restoring Salesforce history, share, and feed items helps to maintain a consistent, compliant, and fully functional Salesforce environment after any data recovery operations. In the event of data loss or corruption, restoring share and feed items helps maintain data integrity and sharing rules, while history tables are backed up for investigative and audit value.

When backing up your data, Own allows you to include in your backups, these ‘group’ tables, relating to Salesforce objects:

- sObjectFeed (i.e. AccountFeed, ContactFeed, OpportunityFeed, Custom Object\_Feed, etc.)
- sObjectShare (i.e. AccountShare, ContactShare, OpportunityShare, Custom Object\_Share, etc.)
- sObjectHistory (i.e. AccountHistory, ContactHistory, OpportunityHistory, Custom\_Object\_History, etc.)

The key reason to back up these objects, is to ensure that there is a complete audit of data, and to help you meet your compliance and industry regulations requirements.

## What Can Be Restored?

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7350e59">&nbsp;</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7350e61">
              <p style="margin-bottom:0;">sObjectHistory</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7350e67">
              <p style="margin-bottom:0;">sObjectShare</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7350e73">
              <p style="margin-bottom:0;">sObjectFeed</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d7350e59 ">
              <p style="margin-bottom:0;">Excluded from Backup by default?</p>
            </td>

            <td data-label="sObjectHistory" class="slds-cell-wrap" style="vertical-align:top;" headers="d7350e61 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>

            <td data-label="sObjectShare" class="slds-cell-wrap" style="vertical-align:top;" headers="d7350e67 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>

            <td data-label="sObjectFeed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7350e73 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d7350e59 ">
              <p style="margin-bottom:0;">Can data be restored?</p>
            </td>

            <td data-label="sObjectHistory" class="slds-cell-wrap" style="vertical-align:top;" headers="d7350e61 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="sObjectShare" class="slds-cell-wrap" style="vertical-align:top;" headers="d7350e67 ">
              <p style="margin-bottom:0;">Manual Shares only</p>
            </td>

            <td data-label="sObjectFeed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7350e73 ">
              <p style="margin-bottom:0;">Yes - but via FeedItems (*See below)</p>
            </td>

          </tr>
        </tbody>
      </table>

## sObjectFeed

- For this table, the records contained are read-only and can't be restored directly
- This table will present all chatter-related and field tracking data against the object (Account, Contacts, Leads, etc.)
- To restore the data in this group table, records must be added to the FeedItem object. The FeedItem object is the source object for all sObjectFeed tables, and adding records to the FeedItem object will show up in the relevant sObjectFeed table

## sObjectShare

- For this table, the records contained can be restored
- The table presents the records that are used by Salesforce to determine what a user can access on a particular record, as per the org’s Sharing and Visibility Rules, Apex Managed Sharing, and Manual Shares
- When restoring a record, the Sharing and Visibility rules configured within the Salesforce org will automatically generate new Share records
- If you have Apex Managed Sharing in place, sharing records will be added/removed in the following circumstances:
    - Once a record is saved
    - If sharing rules are recalculated due to a change to the Object’s organization-wide sharing default

In the event of a data loss or corruption restoration, the sharing rules, including Apex Managed Sharing, will be recalculated. See [Recalculating Apex Managed Sharing](http://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_bulk_sharing_recalc.htm). This will in turn restore the missing share records generated by Apex Managed Sharing and an import would not be required.

- If you have Manual Sharing activated in the Salesforce org; you will need to import any Share records that have a RowCause value of ‘Manual’ using apex data loader or a third party ETL tool of choice.
- When restoring records to this table, it is recommended that Sharing and Visibility rule calculations are deferred until the import has been completed successfully. See [Recalculate Sharing Rules Manually](https://help.salesforce.com/s/articleView?id=platform.security_sharing_recalculating.htm&type=5?_ga=2.177129900.88685653.1753817484-1681807302.1739924393&language=en_US).
- Apex Sharing Reasons
    
    - If Using Custom Apex Sharing Reasons via Automation, it is recommended to rerun that automation to natively recreate those sharing records. However, if there is a limit to this automation or you utilize Apex Sharing Reasons via a manual process, then please refer to the preceding guidance on Manual Sharing.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note Apex Sharing Reasons will appear in the standard ‘rowcause’ column / field on any sharing table for any object.

## sObjectHistory

- For this table, the records contained are read-only
- The table will contain History records relating to field value changes to records
- The records for this table cannot be restored as this is considered an audit object by Salesforce and records cannot be created or updated by a user directly
- To include these objects in backups, go to the Backup Exclusions tab. In the Backup Exclusion Rules table, click the exclusion rule for the sObject you want to include in the backup. Click the X icon to remove the exclusion rule.