---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d533afc535148f561f67bdf048e81bb2fb0d401eb6f6730fa20f1c93ae4b23ec
title: Enable Enhanced Mobile App Security
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_plus_mam_start.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_mam_start.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f683e6bca206bbfba692f425e00b4f7a98fe62d23045b21b2198f8c731f2941
description: Before you can configure mobile app security policies, there are a couple steps to get Enhanced Mobile App Security enabled.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Enable Enhanced Mobile App Security

Before you can configure mobile app security policies, there are a couple steps to get Enhanced Mobile App Security enabled.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Enhanced Mobile Security available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Enhanced Mobile Security available in: Production Orgs and Sandbox</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5000e65">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5000e65 ">To create and modify Enhanced Mobile App Security settings:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5000e65 ">
            <p>Manage Enhanced Mobile App Security</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Modify Metadata</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/images/icon_note.png)

Note Your organization must license Enhanced Mobile App Security in order to use the feature. Contact your Salesforce sales rep for more information.

1. **[Install the Metadata (Optional)](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_mam_metadata.htm&release=264.0.0&type=5)**  
    Metadata is the information that describes the configuration of your org.
2. **[Install the Salesforce Connected Apps (Optional)](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_mam_connected.htm&release=264.0.0&type=5)**  
    This step is required if your org is new and there are no connected apps installed yet. Alternatively, you can log into your org using the Salesforce mobile app to trigger an installation of the required connected apps.
3. **[Enable Users for Security Enforcement](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_mam_user.htm&release=264.0.0&type=5)**  
    You can assign permission set or assign a custom profile to enable user permissions.