---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87567a9061b4da82af144b08518ea51044a09f2c3a0d9611287171b0f9c40f9e
title: Sync Management for the Consumer Goods Offline Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_sync_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_sync_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2487e9a0b4b60693b397937b7d6e59fe0d74097492df1b9a15cc57a579ab24c
description: To ensure retail data and process consistency between your Salesforce org and the Consumer Goods Cloud Offline mobile app, use the synchronization (sync) process that is configured on the Sync Management app. During the sync process, the Sync Management app checks for updates to the Consumer Goods Offline mobile app (business and workflow-specific data, Runtime Artifacts, and metadata that is modified on Salesforce) and transfers these updates to the mobile app.
products:
  - Consumer Goods
release: "264"
---
# Sync Management for the Consumer Goods Offline Mobile App

To ensure retail data and process consistency between your Salesforce org and the Consumer Goods Cloud Offline mobile app, use the synchronization (sync) process that is configured on the Sync Management app. During the sync process, the Sync Management app checks for updates to the Consumer Goods Offline mobile app (business and workflow-specific data, Runtime Artifacts, and metadata that is modified on Salesforce) and transfers these updates to the mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled
            </p>
          </td>

        </tr>
      </tbody>
    </table>

The [Sync Management](https://help.salesforce.com/s/articleView?id=ind.se_concept_sync_intro.htm&type=5&language=en_US) guide provides the instructions on how to configure the synchronization process and data that is synced between Salesforce and mobile devices.

- **[Consumer Goods Cloud Synchronization Limits and Guidelines](https://help.salesforce.com/s/articleView?id=ind.cg_concept_offline_mobile_app_sync_considerations_guidelines.htm&release=264.0.0&type=5)**  
    For data sync performance, create ad hoc visits or orders to download customer data on demand and sync foundational objects. Make sure sales reps have sufficient data in their Consumer Goods Cloud (CG Cloud) offline mobile app during offline visits.