---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2888b06fbb87a4a67a995f3c82899ee18f1de85a4a2c67328d1e93ea9120b1a6
title: Lightning Sync for Microsoft® Exchange Statuses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/exchange_sync_admin_status_msg.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.exchange_sync_admin_status_msg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fce986725028801ae6cdb45fe5c3c538e633bf98a84cf2d489d1332adf53d02e
description: Understanding Lightning Sync for Microsoft Exchange statuses helps you assess and address Lightning Sync errors that appear on the Lightning Sync status page in Salesforce.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Lightning Sync for Microsoft® Exchange Statuses

Understanding Lightning Sync for Microsoft Exchange statuses helps you assess and address Lightning Sync errors that appear on the Lightning Sync status page in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to sync records from: Salesforce Classic, Lightning Experience, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to set up from: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales, Service, and Lightning Platform</td></tr></tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_example.png)

Example

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Contact sync doesn’t support Outlook categories, so contacts labeled with a Salesforce\_Sync category that don’t exist in a contacts subfolder of the same name don’t sync with Salesforce. To avoid this issue, disable contact categories and select the Salesforce\_Sync folder for new contacts in Outlook. See [EAC - New Contacts Created In Outlook with ‘Salesforce\_Sync’ Category Do Not Sync to Salesforce](https://issues.salesforce.com/issue/a028c00000j5kg9AAA/eac--new-contacts-created-in-outlook-with-salesforce_sync-category-do-not-sync-to-salesforce).

## System Statuses

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Configuration Setup Statuses">
        <caption>Configuration Setup Statuses</caption>
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105374e100">If</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105374e103">Provides this status</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105374e106">This status means that</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="If" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d105374e100 ">Microsoft Exchange service account provided:</td>

            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e103 ">
              <var>Your Service Account User Name</var>
            </td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e106 ">You’ve saved your service account credentials in Salesforce, and Lightning Sync
              has recognized a valid service account. This status doesn’t necessarily mean that
              the service account is set up to sync using Lightning Sync. If you continue to have
              sync errors, we recommend that you use Microsoft®’s Remote Connectivity Analyzer
              tool to test your connection and troubleshoot setup issues. </td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e103 ">None</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e106 ">Lightning Sync couldn’t save your service account credentials. Verify that
              you’ve provided the correct service account ID and password and that you’ve set up a
              valid service account in Microsoft Exchange.</td>

          </tr>
          <tr class="">
            <td data-label="If" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d105374e100 ">Outlook integration enabled:</td>

            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e103 ">Yes</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e106 ">You’ve enabled the Outlook integration in Setup. If you’ve set up sales reps to
              select which Microsoft events sync to Salesforce, reps select events using the
              Outlook integration.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e103 ">No</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e106 ">You haven’t enabled the Outlook integration in Setup. If you’ve set up sales
              reps to select which Microsoft events sync to Salesforce, reps can’t select events
              until you’ve enabled the Outlook integration.</td>

          </tr>
          <tr class="">
            <td data-label="If" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d105374e100 ">Salesforce recognizes Microsoft Exchange service account:</td>

            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e103 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/resources-global/_corporate/images/checkmark.png" alt="Exchange Sync status checkmark"></span>
            </td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e106 ">Lightning Sync recognizes the service account that you provided. This status
              doesn’t necessarily mean that the service account is set up to sync using Lightning
              Sync. If you continue to see sync errors, we recommend that you use Microsoft®’s
              Remote Connectivity Analyzer tool to test your connection and troubleshoot setup
              issues.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e103 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/resources-global/_corporate/images/crossmark.png" alt="Exchange Sync status X"></span>
            </td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e106 ">Lightning Sync couldn’t recognize the service account that you provided. Check
              to make sure that you’ve set up a valid service account in Microsoft
              Exchange.</td>

          </tr>
          <tr class="">
            <td data-label="If" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d105374e100 ">Users with linked Microsoft Exchange and Salesforce email
              addresses:</td>

            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e103 ">The expected number of Lightning Sync users</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e106 ">All of your users’ Microsoft Exchange email addresses have mapped correctly to
              the corresponding Salesforce email addresses.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e103 ">An unexpected number of Lightning Sync users</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e106 ">Some of your users’ Microsoft Exchange email addresses have not mapped
              correctly to the corresponding Salesforce email addresses. Compare your users’
              addresses in Exchange and <span id="exchange_sync_admin_status_msg__ProdName"><a name="exchange_sync_admin_status_msg__ProdName"><!-- --></a>Salesforce</span> to verify that they
              match. </td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e103 ">0</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e106 ">None of your users’ Microsoft Exchange email addresses has mapped to its
              corresponding Salesforce email addresses. Contact Salesforce Customer
              Support.</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Contacts Statuses">
        <caption>Contacts Statuses</caption>
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105374e245">If</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105374e248">Provides this status</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105374e251">This status means that</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="If" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d105374e245 ">Last sync activity:</td>

            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e248 ">A contact sync time within the last few minutes</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e251 ">Your organization last synced contacts with Lightning Sync on this date, at
              this time. In general, Lightning Sync is syncing records as expected. If you see
              this status and individual users still report that contacts are not syncing as
              expected, check your Exchange server or Lightning Sync configurations for settings
              related to those particular users.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e248 ">A contact sync time within a few hours</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e251 ">Your organization last synced contacts on this date, at this time. It’s
              possible you recently set up Lightning Sync, because the initial contacts sync might
              take up to several hours to complete. If you haven’t initiated contacts sync for
              your organization for the first time, this status might indicate a problem with
              contacts sync in your organization. Monitor the last sync activity over the next 24
              hours to see if syncing resumes.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e248 ">A contact sync time on a past date</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e251 ">Your organization last synced contacts on this date, at this time. If your
              organization doesn’t sync again within 24 hours, verify that you provided the
              correct Exchange service account credentials, that Salesforce recognized your
              service account, and that you’ve used Microsoft’s Remote Connectivity Analyzer to
              verify that your Exchange server can communicate with Lightning Sync. If the
              analyzer shows that your connection is working, contact Salesforce Customer
              Support.</td>

          </tr>
          <tr class="">
            <td data-label="If" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d105374e245 ">Records synced in last 60 minutes:</td>

            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e248 ">The number of contacts that were synced in your organization in the last 60
              minutes</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e251 ">Within the last 60 minutes, your organization last synced this number of
              contacts.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e248 ">0</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e251 ">Your organization hasn’t synced any contacts within the last 60 minutes.
              Monitor record sync activity over the next 24 hours to see if sync resumes. If sync
              doesn’t resume, use Microsoft’s Remote Connectivity Analyzer to verify that your
              Exchange server can communicate with Lightning Sync. If the analyzer shows that your
              connection is working, contact Salesforce Customer Support. </td>

          </tr>
          <tr class="">
            <td data-label="If" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d105374e245 ">Records synced in last 24 hours:</td>

            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e248 ">The number of contacts that were synced in your organization over the last 24
              hours</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e251 ">Within the last 24 hours, your organization synced this number of
              contacts.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e248 ">0</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e251 ">Your organization hasn’t synced any contacts within the last 60 minutes. Use
              Microsoft’s Remote Connectivity Analyzer to verify that your Exchange server can
              communicate with Lightning Sync. If the analyzer shows that your connection is
              working, contact Salesforce Customer Support.</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Events Statuses">
        <caption>Events Statuses</caption>
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105374e351">If</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105374e354">Provides this status</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105374e357">This status means that</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="If" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d105374e351 ">Last sync activity:</td>

            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e354 ">An event sync time within the last few minutes</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e357 ">Your organization last synced events with Lightning Sync on this date, at this
              time. In general, Lightning Sync is syncing records as expected. If you see this
              status and individual users still report that events are not syncing as expected,
              check your Exchange server or Lightning Sync configurations for settings related to
              those particular users.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e354 ">An event sync time within a few hours</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e357 ">Your organization last synced events on this date, at this time. You might have
              recently set up Lightning Sync, because the initial events sync might take up to
              several hours to complete. If you haven’t initiated events sync for your
              organization for the first time, this status might indicate a problem with events
              sync in your organization. Monitor the last sync activity over the next 24 hours to
              see if syncing resumes.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e354 ">An event sync time on a past date</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e357 ">Your organization last synced events on this date, at this time. If your
              organization doesn’t sync again within 24 hours or longer, verify that you provided
              the correct Exchange service account credentials, that Salesforce recognized your
              service account, and that you’ve used Microsoft’s Remote Connectivity Analyzer to
              verify that your Exchange server can communicate with Lightning Sync. If the
              analyzer shows that your connection is working, contact Salesforce Customer
              Support.</td>

          </tr>
          <tr class="">
            <td data-label="If" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d105374e351 ">Records synced in last 60 minutes:</td>

            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e354 ">The number of events that were synced in your organization in the last 60
              minutes</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e357 ">Within the last 60 minutes, your organization last synced this number of
              events.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e354 ">0</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e357 ">Your organization hasn’t synced any events within the last 60 minutes. Monitor
              record sync activity over the next 24 hours to see if syncing resumes. If syncing
              doesn’t resume, use Microsoft’s Remote Connectivity Analyzer to verify that your
              Exchange server can communicate with Lightning Sync. If the analyzer shows that your
              connection is working, contact Salesforce Customer Support. </td>

          </tr>
          <tr class="">
            <td data-label="If" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d105374e351 ">Records synced in last 24 hours:</td>

            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e354 ">The number of contacts that were synced in your organization in the last 24
              hours</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e357 ">Within the last 24 hours, your organization synced this number of
              contacts.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e354 ">0</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e357 ">Your organization hasn’t synced any events within the last 60 minutes. Use
              Microsoft’s Remote Connectivity Analyzer to verify that your Exchange server can
              communicate with Lightning Sync. If the analyzer shows that your connection is
              working, contact Salesforce Customer Support.</td>

          </tr>
        </tbody>
      </table>

## User Statuses

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Configuration Setup Statuses">
        <caption>Configuration Setup Statuses</caption>
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105374e463">If</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105374e466">Provides this status</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105374e469">This status means that</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="If" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d105374e463 ">User assigned to active Exchange configuration:</td>

            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e466 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/resources-global/_corporate/images/checkmark.png" alt="Exchange Sync status checkmark"></span>
            </td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e469 ">This user is set up to sync in an active Lightning Sync configuration.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e466 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/resources-global/_corporate/images/crossmark.png" alt="Exchange Sync status X"></span>
            </td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e469 ">This user isn’t set up to sync in an active Lightning Sync
              configuration.</td>

          </tr>
          <tr class="">
            <td data-label="If" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d105374e463 ">User mailbox is running on supported version of Microsoft
              Exchange:</td>

            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e466 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/resources-global/_corporate/images/checkmark.png" alt="Exchange Sync status checkmark"></span>
            </td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e469 ">Lightning Sync supports this user’s version of Microsoft Exchange.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e466 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/resources-global/_corporate/images/crossmark.png" alt="Exchange Sync status X"></span>
            </td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e469 ">Lightning Sync doesn’t support this user’s version of Microsoft
              Exchange.</td>

          </tr>
          <tr class="">
            <td data-label="If" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d105374e463 ">User recognized by Exchange service account:</td>

            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e466 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/resources-global/_corporate/images/checkmark.png" alt="Exchange Sync status checkmark"></span>
            </td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e469 ">This user is represented by the service account that you’ve set up in Exchange,
              and Lightning Sync can communicate with your Exchange service account.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e466 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/resources-global/_corporate/images/crossmark.png" alt="Exchange Sync status X"></span>
            </td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e469 ">This user isn’t represented by the service account that you’ve set up in
              Exchange, or Lightning Sync can’t communicate with the Exchange service account that
              you provided. Check your Exchange service account setup to verify that you’ve set up
              a valid service account and that it accurately represents this user.</td>

          </tr>
          <tr class="">
            <td data-label="If" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d105374e463 ">User’s reset sync status:</td>

            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e466 ">Marked for reset</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e469 ">You’ve reset this user for sync, but the reset hasn’t started. Your reset
              request is in the system queue and will be completed when the system is
              available.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e466 ">Reset in progress</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e469 ">The reset sync process is in progress. When reset is complete, “User’s reset
              sync status” is no longer displayed on this page. </td>

          </tr>
          <tr class="">
            <td data-label="If" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d105374e463 ">User set up Outlook integration:</td>

            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e466 ">Yes</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e469 ">This sales reps has set up the Outlook integration. If you’ve set up reps to
              select which Microsoft events sync to Salesforce, reps select events using the
              Outlook integration.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e466 ">No</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e469 ">This sales rep hasn’t set up the Outlook integration. If you’ve set up reps to
              select which Microsoft events sync to Salesforce, reps can’t select events until
              they’ve set up the Outlook integration.</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Contacts Statuses">
        <caption>Contacts Statuses</caption>
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105374e638">If</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105374e641">Provides this status</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105374e644">This status means that</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="If" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d105374e638 ">Salesforce_Sync folder found:</td>

            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e641 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/resources-global/_corporate/images/checkmark.png" alt="Exchange Sync status checkmark"></span>
            </td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e644 ">The Salesforce_Sync folder was found in this user’s email account under the
              Contacts directory.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e641 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/resources-global/_corporate/images/crossmark.png" alt="Exchange Sync status X"></span>
            </td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e644 ">Lightning Sync can’t find the Salesforce_Sync folder on your Exchange server or
              can’t create it automatically for this user. You can create the folder
              Salesforce_Sync for this user as a subdirectory under the Contacts directory in this
              user’s email account.</td>

          </tr>
          <tr class="">
            <td data-label="If" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d105374e638 ">Salesforce and Exchange email addresses linked:</td>

            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e641 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/resources-global/_corporate/images/checkmark.png" alt="Exchange Sync status checkmark"></span>
            </td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e644 ">This user’s Microsoft Exchange email address has mapped to the user’s
              Salesforce email address correctly.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e641 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/resources-global/_corporate/images/crossmark.png" alt="Exchange Sync status X"></span>
            </td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e644 ">This user’s Microsoft Exchange email address hasn’t mapped to the user’s
              Salesforce email address correctly. Reset sync for this user.</td>

          </tr>
          <tr class="">
            <td data-label="If" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d105374e638 ">Salesforce to Exchange sync status:</td>

            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e641 ">Not started</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e644 ">This user’s contacts hasn’t started syncing from Salesforce to Exchange.
            </td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e641 ">Initial sync in progress</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e644 ">This user’s contacts are syncing from Salesforce to Exchange for the first
              time. This initial sync might take several hours.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e641 ">Initial sync completed</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e644 ">This user’s contacts have completed syncing from Salesforce to Exchange for the
              first time.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e641 ">Sync in progress</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e644 ">This user’s contacts are syncing from Salesforce to Exchange right now.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e641 ">In sync</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e644 ">This user’s contacts have completed syncing from Salesforce to
              Exchange.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e641 ">Exchange configuration not set to sync</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e644 ">This user isn’t set up to sync contacts from Salesforce to Exchange in an
              active Lightning Sync configuration.</td>

          </tr>
          <tr class="">
            <td data-label="If" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d105374e638 ">Exchange to Salesforce sync status:</td>

            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e641 ">Not started</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e644 ">This user’s contacts have not started syncing from Exchange to Salesforce yet.
            </td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e641 ">Initial sync in progress</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e644 ">This user’s contacts are syncing from Exchange to Salesforce for the first
              time. This initial sync might take several hours.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e641 ">Initial sync completed</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e644 ">This user’s contacts have completed syncing from Exchange to Salesforce for the
              first time.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e641 ">Sync in progress</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e644 ">This user’s contacts are syncing from Exchange to Salesforce.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e641 ">In sync</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e644 ">This user’s contacts have completed syncing from Exchange Salesforce.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e641 ">Exchange configuration not set to sync</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e644 ">This user isn’t set up to sync contacts from Exchange to Salesforce in an
              active Lightning Sync configuration.</td>

          </tr>
          <tr class="">
            <td data-label="If" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e638 ">Records in sync</td>

            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e641 ">The number of contacts that are syncing for this user</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e644 ">This user has this number of contacts syncing between Exchange and Salesforce.
              If this user’s contacts are syncing as expected, this number matches the number of
              contacts in this user’s Salesforce_Sync folder.</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Event Statuses">
        <caption>Event Statuses</caption>
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105374e865">If</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105374e868">Provides this status</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105374e871">This status means that</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="If" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d105374e865 ">Calendar folder found:</td>

            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e868 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/resources-global/_corporate/images/checkmark.png" alt="Exchange Sync status checkmark"></span>
            </td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e871 ">The calendar folder was found in this user’s email account.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e868 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/resources-global/_corporate/images/crossmark.png" alt="Exchange Sync status X"></span>
            </td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e871 ">Lightning Sync can’t find the user’s calendar folder on your Exchange
              server.</td>

          </tr>
          <tr class="">
            <td data-label="If" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d105374e865 ">Salesforce and Exchange email addresses linked:</td>

            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e868 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/resources-global/_corporate/images/checkmark.png" alt="Exchange Sync status checkmark"></span>
            </td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e871 ">This user’s Microsoft Exchange email address has mapped to the user’s
              Salesforce email address correctly.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e868 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/resources-global/_corporate/images/crossmark.png" alt="Exchange Sync status X"></span>
            </td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e871 ">This user’s Microsoft Exchange email address hasn’t mapped to the user’s
              Salesforce email address correctly. Reset sync for this user.</td>

          </tr>
          <tr class="">
            <td data-label="If" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d105374e865 ">Salesforce to Exchange sync status:</td>

            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e868 ">Not started</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e871 ">This user’s events haven’t started syncing from Salesforce to Exchange.
            </td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e868 ">Initial sync in progress</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e871 ">This user’s events are syncing from Salesforce to Exchange for the first time.
              This initial sync might take several hours.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e868 ">Initial sync completed</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e871 ">This user’s events have completed syncing from Salesforce to Exchange for the
              first time.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e868 ">Sync in progress</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e871 ">This user’s events are syncing from Salesforce to Exchange right now.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e868 ">In sync</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e871 ">This user’s events have completed syncing from Salesforce to Exchange.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e868 ">Exchange configuration not set to sync</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e871 ">This user isn’t set up to sync events from Salesforce to Exchange in an active
              Lightning Sync configuration.</td>

          </tr>
          <tr class="">
            <td data-label="If" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d105374e865 ">Exchange to Salesforce sync status:</td>

            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e868 ">Not started</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e871 ">This user’s events haven’t started syncing from Exchange to Salesforce.
            </td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e868 ">Initial sync in progress</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e871 ">This user’s events are syncing from Exchange to Salesforce for the first time.
              This initial sync might take several hours.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e868 ">Initial sync completed</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e871 ">This user’s events have completed syncing from Exchange to Salesforce for the
              first time.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e868 ">Sync in progress</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e871 ">This user’s events are syncing from Exchange to Salesforce.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e868 ">In sync</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e871 ">This user’s events have completed syncing from Exchange Salesforce.</td>

          </tr>
          <tr class="">
            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e868 ">Exchange configuration not set to sync</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e871 ">This user isn’t set up to sync events from Exchange to Salesforce in an active
              Lightning Sync configuration.</td>

          </tr>
          <tr class="">
            <td data-label="If" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e865 ">Records in sync</td>

            <td data-label="Provides this status" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e868 ">The number of events that are syncing for this user</td>

            <td data-label="This status means that" class="slds-cell-wrap" style="vertical-align:top;" headers="d105374e871 ">This user has this number of events syncing from Exchange to Salesforce. If
              this user reports difficulty syncing only some events, verify that the user is set
              up to sync events as expected in the user’s Lightning Sync configuration and that
              the user didn’t assign the <samp class="parmname">private</samp> option to the event. Also
              remember that at this time, Lightning Sync doesn’t sync recurring events or invitees
              on events.</td>

          </tr>
        </tbody>
      </table>