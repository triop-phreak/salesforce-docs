---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7e4eef45ff7f15489928012d6321f318f00d34f0881779c9768e2b75e2b64bf
title: Guidelines for Filtering Contacts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/aac_contact_sync_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.aac_contact_sync_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85519d79bc5d19814cb985d648b048f120f29264f36fb6124c813afa8618f0dc
description: With contact sync filters, you can select which contacts sync from Salesforce to your users’ Microsoft or Google applications.Learn about how sync filters work differently, depending on how they’re set.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Guidelines for Filtering Contacts

With contact sync filters, you can select which contacts sync from Salesforce to your users’ Microsoft or Google applications.Learn about how sync filters work differently, depending on how they’re set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note We’re reorganizing the Einstein Activity Capture documentation. We’re moving some information around, but we aren’t deleting anything.

You can define contact sync filters from the General Settings and Advanced Settings tabs when editing a configuration.

## Options for Filtering Contacts

![Contact sync general settings in Einstein Activity Capture setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/aac/aac_contact_sync_filters_record_ownership.png)

Use the record ownership filter (1) to sync contacts to your users’ connected accounts based on who owns the contact record. When you select **All Contacts**, all Salesforce contacts that users can access sync with your users’ connect account. Access to Salesforce contacts is based on your sharing settings. When you select **Contacts Users Own**, only contacts that users own sync with users’ connected accounts. And when a synced contact is updated, those changes sync for the current owner only. For the best experience, select **Contacts Users Own**. That way, your sales reps can focus on the contacts that are most important to them.

![Contact sync advanced settings in Einstein Activity Capture setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/aac/aac_contact_sync_filters.png)

Optionally, use condition filters (2) to sync contacts to your users’ connected accounts based on contact record field values. To sync, contacts must meet all the condition filters you set. You can also select **Sync contacts users follow in Chatter** (3) to sync contacts to your users’ connected accounts based on which contacts they follow in Chatter.

## How Sync Contacts Users Follow in Chatter Works

The Sync Contacts Users Follow in Chatter filter works differently depending on your record ownership and condition filters.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52954e188">RECORD OWNERSHIP FILTER</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52954e191">ANY CONDITION FILTERS?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52954e194">CONTACTS THAT SYNC</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="RECORD OWNERSHIP FILTER" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d52954e188 ">All Contacts</td>

            <td data-label="ANY CONDITION FILTERS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d52954e191 ">No</td>

            <td data-label="CONTACTS THAT SYNC" class="slds-cell-wrap" style="vertical-align:top;" headers="d52954e194 ">All Salesforce contacts that users can access sync to users’ connected
              accounts, including contacts that users follow in Chatter.</td>

          </tr>
          <tr class="">
            <td data-label="ANY CONDITION FILTERS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d52954e191 ">Yes</td>

            <td data-label="CONTACTS THAT SYNC" class="slds-cell-wrap" style="vertical-align:top;" headers="d52954e194 ">Salesforce contacts that users can access, including contacts that users follow
              in Chatter, sync to your users’ connected accounts only if they meet the condition
              filters.</td>

          </tr>
          <tr class="">
            <td data-label="RECORD OWNERSHIP FILTER" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d52954e188 ">Contacts Users Own</td>

            <td data-label="ANY CONDITION FILTERS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d52954e191 ">No</td>

            <td data-label="CONTACTS THAT SYNC" class="slds-cell-wrap" style="vertical-align:top;" headers="d52954e194 ">All Salesforce contacts that users own plus the contacts that users follow in
              Chatter sync to users’ connected accounts.</td>

          </tr>
          <tr class="">
            <td data-label="ANY CONDITION FILTERS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d52954e191 ">Yes</td>

            <td data-label="CONTACTS THAT SYNC" class="slds-cell-wrap" style="vertical-align:top;" headers="d52954e194 ">Salesforce contacts that users own sync to your users’ connected accounts only
              if they meet the condition filters. Also, the Salesforce contacts that users follow
              in Chatter sync to users’ connected accounts, even if those contacts don’t meet the
              condition filters.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Define Which Data to Capture Through an Einstein Activity Capture Configuration](https://help.salesforce.com/s/articleView?id=sales.aac_setup_create_configuration.htm&release=264.0.0&type=5 "Configurations determine which data gets captured and how it flows between Salesforce and your connected account. You create one configuration during the initial setup and you can add more to customize data capture and sync behavior for specific users or profiles. By default, Einstein Activity Capture syncs events and contacts bi-directionally, though you can edit these settings at any time.")
- [Preparing to Sync Contacts with Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_contact_sync_prepare.htm&release=264.0.0&type=5 "If your Salesforce admin configured Einstein Activity Capture to sync contacts, review our suggestions for making sure it works the way you want.")