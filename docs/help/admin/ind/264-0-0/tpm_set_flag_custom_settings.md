---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e146fffe5b83387e7181652b6a3f76bc8b73f4d9fdea03aba2aca66456971695
title: Set the Data Cloud Enabled Flag in Custom Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_set_flag_custom_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_set_flag_custom_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 281ffc34e03fdbb6113735787118940d078bd8a4712a1bed8f9ea4e81ea623c3
description: The Consumer Goods Processing Service uses the Data Cloud Enabled field in Custom Settings to determine whether Data 360 is enabled.
products:
  - Consumer Goods
release: "264"
---
# Set the Data Cloud Enabled Flag in Custom Settings

The Consumer Goods Processing Service uses the Data Cloud Enabled field in Custom Settings to determine whether Data 360 is enabled.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Einstein 1</strong>, and <strong>Agentforce 1</strong> Editions with Consumer Goods Cloud Trade Promotion Management and Data 360</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43939e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43939e74 ">To manage, create, edit, and delete custom settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43939e74 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To create the Data Cloud Enabled field, see [Define Custom Settings](https://help.salesforce.com/s/articleView?language=en_US&id=platform.cs_define.htm&type=5).

1. From Setup, enter **Custom Settings** in the Quick Find box, select **Custom Settings**, then click **Manage** next to System Setting.
2. Edit the **Data\_Cloud\_Enabled** field and set the value to true.
3. Save your changes.
4. From the App Launcher, find and select **SF Data Sync**.
5. Select the System Setting object and click **Sync**.