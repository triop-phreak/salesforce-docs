---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d79e926e34e674a8a1169f7a8870e3e65aec47c52a5388a01584fcbccc6a474
title: Set Up Data Streams and Custom Data Model Objects Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_unified_health_scoring_cdp_set_up_data_streams.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_unified_health_scoring_cdp_set_up_data_streams.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3baea20fdae12df6da62c5b43adbe165353c1320253ab72945493aa8084fd5af
description: If the Unified Health Scoring data kit doesn’t have a data stream you need, or if you’d prefer not to use the data kit, you can configure your own data streams and custom data model objects manually.
products:
  - Health
release: "264"
---
# Set Up Data Streams and Custom Data Model Objects Manually

If the Unified Health Scoring data kit doesn’t have a data stream you need, or if you’d prefer not to use the data kit, you can configure your own data streams and custom data model objects manually.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d181117e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d181117e60 ">To manage Data 360</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d181117e60 ">Data Cloud Architect permission set </td>

          </tr>
        </tbody>
      </table>

1. In the App Launcher, find and select **Data Streams**.
2. Click **New**.
3. Select **Salesforce CRM** and click **Next**.
4. Click **All Objects**, select an object to create a data stream for, and click **Next**.
    
    You can only select objects with Read and View All Records access in the Data Cloud Salesforce Connector permission set.
5. Select the fields you need in the data stream and click **Next**.
    
    You can only select fields with Read access in the Data Cloud Salesforce Connector permission set.
6. Deploy your data stream.
7. After a data stream is created, go to its record page, and click **Start Data Mapping**.
8. Click **Select Objects**, then click **Custom Data Model**.
9. Click **New Custom Object**.
10. Select the fields for your custom data model object and click **Save**.
    
    You only see the fields you selected for your data stream here.
    
    Wait for the system to map the fields in your data stream to the fields in your custom data model. This mapping can take a couple of minutes.
11. Review the mapped fields and click **Save**.
12. Repeat these steps for each object needed for your calculations.

Now that your data streams and data model objects are set up, you can configure your calculated insights.