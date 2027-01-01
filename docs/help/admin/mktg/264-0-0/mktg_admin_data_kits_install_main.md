---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 892cbc62f18e6fc003bddd727a4226acb8c0c01235fd476287b5b3d50433a80f
title: Deploy Data Kits for Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_data_kits_install_main.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_data_kits_install_main.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a8e78bd91605138ba1dee0f84c066cbc555db35fcd462f24839cbf36012e440
description: Data kits contain the objects, fields, and data connections that make Marketing Cloud Next work. Marketing data kits are required for all Marketing Cloud Next users, but the sales data kit is optional based on how you manage your CRM data.
products:
  - Marketing
release: "264"
---
# Deploy Data Kits for Marketing Cloud Next

Data kits contain the objects, fields, and data connections that make Marketing Cloud Next work. Marketing data kits are required for all Marketing Cloud Next users, but the sales data kit is optional based on how you manage your CRM data.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d74221e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74221e56 ">To deploy data kits in setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74221e56 ">
              <p>System Administrator profile </p>
              <p>AND </p>
              <p style="margin-bottom:0;"><span>Data Cloud Architect</span> AND
                Marketing Cloud Admin permission sets</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74221e56 ">To deploy data streams manually:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74221e56 "><span>Data Cloud Architect</span> permission set</td>

          </tr>
        </tbody>
      </table>

Here are some things to consider before you deploy data kits in Marketing Cloud Next.

- Before you deploy data kits, make sure that each step in the Enable Marketing Cloud section is complete. You can resolve some issues on your own, but some errors require that you contact Salesforce Customer Support. See [Setting Up Your Marketing App](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_overview.htm&release=264.0.0&type=5 "To get started with Marketing Cloud Next, complete some basic settings, then continue through the required and recommended steps. The time it takes to complete setup depends on the features that you want to use.").
- Data streams consume Data 360 credits based on the amount of batch data that's processed. See [Data 360 Billable Usage Types](https://help.salesforce.com/s/articleView?id=data.c360_a_billing.htm&language=en_US).
- If you're setting up Marketing Cloud Next in a Data 360 One companion org, the data kits are deployed in the home org.
- When an update is available for a data kit, we notify you to return to the Basic Settings page and redeploy it.

## Deploy or Update Required Marketing Data Kits

You can quickly deploy or update all the required marketing data kits with one click. If you’re deploying for the first time, the CRM and ingestion data streams for all the listed data kits are deployed in Data 360. If you’re updating, the data kits with changes are redeployed.

1. From Setup, in the Quick Find box, enter Basic.
2. Under Marketing Setup, click **Basic Settings**.
3. In the Deploy Marketing Data Kits section, click **Deploy** or **Update**.

The status of each data kit and its related data streams is shown, so you can confirm that they’re deployed successfully. This process takes a few minutes. To learn how to deploy a data stream manually, see [Manually Deploy the Updated Data Streams](https://help.salesforce.com/s/articleView?id=005316702&type=1&language=en_US).

## Deploy or Update the Sales Data Kit

The optional Sales data kit ingests Salesforce CRM data from your accounts, contacts, leads, and opportunities. It's the fastest path to building Identity Resolution rulesets and enabling features that track engagement, because it saves you from mapping those objects yourself.

If you manage customer identity outside of Salesforce, or want more control over which CRM data to bring into Data 360, you can skip deploying the sales data kit. If you don’t deploy the sales data kit, certain features like reporting dashboards require extra configuration. Opportunity Influence requires the sales data kit.

1. From Setup, in the Quick Find box, enter Basic.
2. Under Marketing Setup, click **Basic Settings**.
3. In the Deploy the Sales Data Kit section, click **Deploy** or **Update**.

The page shows the status of the sales data kit, so you can confirm that it deployed successfully.