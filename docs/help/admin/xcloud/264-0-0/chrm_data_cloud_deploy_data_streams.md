---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c54267649ff8f6e53236623c48d9f88bb2f157bc785d067248be0410df1927b
title: Deploy the Data Streams from Channel Revenue Management Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_data_cloud_deploy_data_streams.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_deploy_data_streams.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4bc3d0bedcd82dd098516f2d4d46edfa1a14f107cd10c91dca2a597c34f396aa
description: Create a data stream to connect your Salesforce org to Data Cloud. These data streams ingest your rebate program rules, active members, and benefit parameters directly into the engine staging areas.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Deploy the Data Streams from Channel Revenue Management Data Kit

Create a data stream to connect your Salesforce org to Data Cloud. These data streams ingest your rebate program rules, active members, and benefit parameters directly into the engine staging areas.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45920e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45920e66 ">To use Data Cloud for Channel Revenue Management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45920e66 ">
              <p>Salesforce org: Customize Application AND Use Rebate and Accrual Management
                Advanced (or Use Manufacturing Rebates depending on license)</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud
                org: Data Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data Cloud, go to the **Data Streams** tab.
2. Click **New**.
3. Select **Salesforce CRM**, and then click **Next**.
4. Select the specific Salesforce CRM org where your active rebate program definitions reside.
5. In the Custom Data Bundles list, select **ChannelRevenueMgmtBundle**.
6. Click **Next**.
7. Select your target data space.
8. Review the field schemas. By default, all system field mappings required for calculation metadata flow automatically.
9. Click **Deploy**.
    
    The Data Streams tab tracks the initialization. Your platform is ready when the status reads Active.