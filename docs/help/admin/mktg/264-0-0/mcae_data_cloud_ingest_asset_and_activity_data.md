---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cae3df2d8c699d52e4026fa78cea85dc2793dcfc20fd282957260998fdae51f8
title: Ingest Asset and Activity Data from Account Engagement into Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_data_cloud_ingest_asset_and_activity_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_data_cloud_ingest_asset_and_activity_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 644b1d6de08cac822d67501e11389fd78cc65c87a8a14a8e231df2859c81620f
description: To ingest engagement activity and marketing asset data from Account Engagement into Data 360, create data streams from the Salesforce CRM and Marketing - Account Engagement CRM data bundles.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Ingest Asset and Activity Data from Account Engagement into Data 360

To ingest engagement activity and marketing asset data from Account Engagement into Data 360, create data streams from the Salesforce CRM and Marketing - Account Engagement CRM data bundles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with <span>Account Engagement</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d51838e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51838e79 ">To connect data to <span>Data 360</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51838e79 "><span>Data Cloud Architect</span> permission set</td>

          </tr>
        </tbody>
      </table>

Before you start, [connect Account Engagement to Data 360](https://help.salesforce.com/s/articleView?id=mktg.mcae_data_cloud_add_business_units.htm&language=en_US) and [review considerations for ingesting engagement data to Data 360](https://help.salesforce.com/s/articleView?id=mktg.mcae_data_cloud_import_engagement_considerations.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note The Marketing - Account Engagement CRM data bundle installs the field mappings and data streams for the Marketing Form, Marketing Link, Landing Page, and List Email objects. Install the bundle one time for all four objects.

## Install the Account Engagement CRM Data Bundle

1. From Setup, in the Quick Find box, enter Data Cloud, and select **Salesforce CRM** under Marketing.
2. From the dropdown next to Marketing - Account Engagement CRM data bundle, select **Install** or **Update**.
3. After the bundle is installed, deploy the data streams.
    1. Go to the Data Streams tab.
    2. Click **New**, and select the **Salesforce CRM** connected source.
    3. Click **Next**.
    4. Select the Marketing - Account Engagement CRM data bundle, and click **Next**.
    5. Deploy the data streams to the default data space.

## Deploy the Account Engagement CRM Asset Data Streams

1. In Data 360, create a data stream.
2. Click **New**, and select the **Salesforce CRM** connected source.
3. Click **Next**.
4. Select the Marketing - Account Engagement CRM data bundle, and click **Next**.
5. Deploy the data streams to the default data space.

## Deploy the Account Engagement Activity Data Streams

1. In Data 360, create a data stream.
2. Click **New**, and select the Account Engagement connected source.
3. Select a business unit.
4. Select the type of engagement data to ingest, and then click **Deploy**.
5. Repeat Steps 1-4 for each engagement activity type.
6. After all Account Engagement engagement data streams are deployed, open the [Account Engagement Data Cloud connector](https://help.salesforce.com/s/articleView?id=mktg.mcae_data_cloud_add_business_units.htm&language=en_US) and click **Resume Sync**.