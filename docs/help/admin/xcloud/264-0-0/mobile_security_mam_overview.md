---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1075f4fdab3f2e8f30254106e0c9e0599c4023cd3a5a03f54056d1c676f6c24
title: Mobile Application Management (MAM) with Enhanced Mobile App Security
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mobile_security_mam_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_mam_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 537a8e67cec958135d3400ca2c170828f780897c6945275842504085c274a8c1
description: Salesforce offers Enhanced Mobile App Security, a paid mobile application management (MAM) add-on designed to meet high security and compliance needs for the Salesforce mobile app.
products:
  - Security
  - Mobile App
  - Cross Cloud
release: "264"
---
# Mobile Application Management (MAM) with Enhanced Mobile App Security

Salesforce offers Enhanced Mobile App Security, a paid mobile application management (MAM) add-on designed to meet high security and compliance needs for the Salesforce mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Enhanced Mobile Security available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Enhanced Mobile Security available in: Production Orgs and Sandbox</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1214e65">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1214e65 ">To create and modify Enhanced Mobile App Security settings:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1214e65 ">
            <p>Manage Enhanced Mobile App Security</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Modify Metadata</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mobile_security-264-0-0-production-enus/e6b1fb53-b546-4e0d-ad44-6b72e3053f83/images/icon_note.png)

Note Your organization must license Enhanced Mobile App Security in order to use the feature. Contact your Salesforce sales rep for more information.

Unlike external mobile device management (MDM) solutions, Enhanced Mobile App Security protects at the app level, so it doesn’t need to manage users’ entire devices. Using the convenient Mobile Security Setup UI, you can configure a range of security policies to limit users’ access and actions, and you can specify the severity of violations. You can also monitor user actions required for your compliance checks.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mobile_security-264-0-0-production-enus/e6b1fb53-b546-4e0d-ad44-6b72e3053f83/images/icon_important.png)

Important Starting with the Winter ‘24 release (October 2023), Salesforce will end support for setting and enforcing mobile security policies via Connected App custom attributes. If your org has configured Connected App custom attributes to set mobile security policies, we strongly encourage you to migrate your existing security policies to the Mobile Security Setup UI as soon as possible.

- **[Enable Enhanced Mobile App Security](https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_mam_start.htm&release=264.0.0&type=5)**  
    Before you can configure mobile app security policies, there are a couple steps to get Enhanced Mobile App Security enabled.
- **[Enable and Configure Mobile App Security Policies](https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_mam_setup_ui.htm&release=264.0.0&type=5)**  
    Use the convenient Setup UI to enable, configure, and enforce mobile security policies.
- **[What Your Users See](https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_mam_ui.htm&release=264.0.0&type=5)**  
    Users with the Enforce Enhanced Mobile App Security user permission see a dedicated user interface in the Salesforce mobile app.