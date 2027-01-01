---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6f9fa872c50c1365c2f87019ff7912fc668b9bb5ec16ae0f76722f481ed58f0
title: Synchronization Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_synchronization_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_synchronization_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e6dc5578bb0af3d64ac036be70f4afcd04bda0b54042fb14cfc01a231393ed3
description: Define device synchronization settings between the Life Sciences Cloud mobile app and your Salesforce org to support data management and control. Help your mobile app users keep their data current so they can make well-informed decisions.
products:
  - Life Sciences
release: "264"
---
# Synchronization Management

Define device synchronization settings between the Life Sciences Cloud mobile app and your Salesforce org to support data management and control. Help your mobile app users keep their data current so they can make well-informed decisions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Synchronization Process

This diagram shows the synchronization process between your Salesforce org and the Life Sciences Cloud mobile app.

![The Sync process](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_sync_management_process.png)

## Synchronization Types

Synchronization between the Life Sciences Cloud mobile app and your Salesforce org can happen in a few different ways: Full, Delta, and Upload Only.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d152867e83">Sync Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d152867e86">What it Does</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d152867e89">When it Happens</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Sync Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d152867e83 ">Full</td>

            <td data-label="What it Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d152867e86 ">Downloads all territory-specific data and metadata to the user’s mobile device
              and then uploads their transactions, logs, and statistics to Salesforce. After a full sync that includes metadata, changes take effect in the mobile app immediately without a restart.</td>

            <td data-label="When it Happens" class="slds-cell-wrap" style="vertical-align:top;" headers="d152867e89 ">
              <ul>
                <li>Initial Sync: This happens after a user’s first login and territory selection
                  (if applicable).</li>

                <li>Territory Switch Sync: This happens after a user switches to a different
                  territory.</li>

                <li>Extended Offline Work: If a user works offline for longer than the configured
                  Days Offline Limit (without an initial or territory switch).</li>

                <li>Admin-Forced Sync: If an admin enables Is Full Sync Enforced on a user’s Life
                  Science Mobile App record, the user is notified on the next app launch that a
                  full sync is required, and the app automatically starts the full sync during the
                  next delta sync.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Sync Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d152867e83 ">Delta</td>

            <td data-label="What it Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d152867e86 ">Refreshes the app’s database, downloads the latest information and sends the
              user’s changes to the server, and downloads list views. This process can run in the
              foreground (which requires the user to wait before using the app) or in the
              background. After a delta sync that includes metadata, changes take effect in the mobile app immediately without a restart.</td>

            <td data-label="When it Happens" class="slds-cell-wrap" style="vertical-align:top;" headers="d152867e89 ">
              <ul>
                <li>During Manual Sync after a user taps Sync Database.</li>

                <li>After a user unlocks the app with their passcode. If metadata has changed, the
                  user is prompted to download the metadata (or skip). When users accept the download, changes take effect immediately after the sync.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Sync Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d152867e83 ">Upload Only</td>

            <td data-label="What it Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d152867e86 ">Uploads mobile app data, such as transactions, logs, and statistics, to
              Salesforce. It’s a one-way process, so no metadata or other data is downloaded to
              the user’s device.</td>

            <td data-label="When it Happens" class="slds-cell-wrap" style="vertical-align:top;" headers="d152867e89 ">
              <ul>
                <li>After a user saves or deletes a record, the app initiates the upload in the
                  background to sync all transactions currently in the queue. If a Wi-Fi
                  connection isn’t available, the transaction stays in the queue until the next
                  synchronization attempt.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Synchronization Management Data Model

Synchronization Management uses many objects and fields to help users synchronize data in your Salesforce org and the Life Sciences Cloud mobile app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Synchronization management objects aren’t accessible in Object Manager. However, you can access them through data tools.

- **[Life Sciences Cloud Mobile App Sync Best Practices](https://help.salesforce.com/s/articleView?id=ind.lsc_synchronization_management_guidelines.htm&release=264.0.0&type=5)**  
    Optimize sync performance and secure data in the Life Sciences Cloud mobile app. Configure DbSchema settings to control what data downloads to mobile devices, set appropriate sharing settings, and monitor sync transactions daily.
- **[Clone and Activate the Sync Processor Scheduler Flow](https://help.salesforce.com/s/articleView?id=ind.lsc_synchronization_management_sync_processor_scheduler_flow.htm&release=264.0.0&type=5)**  
    To automate data synchronization from the Life Sciences Cloud mobile app to your Salesforce org, clone and activate the Sync Processor Scheduler flow. This flow automates the scheduling of the Sync Processor batch management job. The Scheduler flow runs daily at 1:00 AM UTC, processing Device Sync Transaction records from the past 60 days.
- **[Manage Sync Transactions](https://help.salesforce.com/s/articleView?id=ind.lsc_synchronization_management_transactions.htm&release=264.0.0&type=5)**  
    View completed synchronization records and manually update or retry synchronization transactions in the Synchronization Admin Console.
- **[Configure Mobile Sync Settings](https://help.salesforce.com/s/articleView?id=ind.lsc_synchronization_management_configure_mobile_sync_settings.htm&release=264.0.0&type=5)**  
    Set the mobile sync settings at the org default or user profile level to determine the record synchronization details.
- **[Configure Sync Processor Settings](https://help.salesforce.com/s/articleView?id=ind.lsc_synchronization_management_configure_sync_processor_settings.htm&release=264.0.0&type=5)**  
    Define comprehensive guidelines for managing records throughout their lifecycle. Descriptive record handling rules help to ensure regulatory compliance and are crucial for data integrity, efficient information management, and risk mitigation.