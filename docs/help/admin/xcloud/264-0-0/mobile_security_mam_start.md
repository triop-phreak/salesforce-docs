---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: edf50107f61e03c84ccab5b8de06ebe6cf0384f50c228dac00103739c182600d
title: Enable Enhanced Mobile App Security
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mobile_security_mam_start.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_mam_start.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69165eec7cdb0954da93627dc7de172edcf52c48dbaba4d0dd4de1daea477f2a
description: Before you can configure mobile app security policies, there are a couple steps to get Enhanced Mobile App Security enabled.
products:
  - Security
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
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3938e65">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3938e65 ">To create and modify Enhanced Mobile App Security settings:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3938e65 ">
            <p>Manage Enhanced Mobile App Security</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Modify Metadata</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mobile_security-264-0-0-production-enus/e6b1fb53-b546-4e0d-ad44-6b72e3053f83/images/icon_note.png)

Note Your organization must license Enhanced Mobile App Security in order to use the feature. Contact your Salesforce sales rep for more information.

1. **[Install the Metadata (Optional)](https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_mam_metadata.htm&release=264.0.0&type=5)**  
    Metadata is the information that describes the configuration of your org.
2. **[Install the Salesforce Connected Apps (Optional)](https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_mam_connected.htm&release=264.0.0&type=5)**  
    This step is required if your org is new and there are no connected apps installed yet. Alternatively, you can log into your org using the Salesforce mobile app to trigger an installation of the required connected apps.
3. **[Enable Users for Security Enforcement](https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_mam_user.htm&release=264.0.0&type=5)**  
    You can assign permission set or assign a custom profile to enable user permissions.