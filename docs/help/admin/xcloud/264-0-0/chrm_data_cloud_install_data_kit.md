---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea47789836154d8a979cc8b076fdc68fbbc9d508d8c2f769eb99d8eb1830e10b
title: Install the Channel Revenue Management Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_data_cloud_install_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_install_data_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f21db48629d3076348ac3bbc5b07162b10e4e12f251c32ac3dd1bbd3625cc1b
description: To create the necessary Data Lake Objects (DLOs) and data model objects (DMOs) for your calculations, deploy the standard package in your org.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Install the Channel Revenue Management Data Kit

To create the necessary Data Lake Objects (DLOs) and data model objects (DMOs) for your calculations, deploy the standard package in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24213e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24213e63 ">To use Data Cloud for Channel Revenue Management</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24213e63 ">
              <p>Salesforce org: Customize Application AND Use Rebate and Accrual Management
                Advanced (or Use Manufacturing Rebates depending on license)</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud
                org: Data Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Make sure that you're logged in to the Salesforce org where you want to install the package.

1. From Data Cloud Setup, enter Data Kits in the Quick Find box, and select **Data Kits**.
2. Find and select the standard **Channel Revenue Management** data kit (API Name: ChannelRevenueMgmt).
3. Click **Data Kit Deploy**.
4. Select a data space.
5. Enter the org ID.
6. Click **Deploy** to automatically provision the foundational data models and connections.