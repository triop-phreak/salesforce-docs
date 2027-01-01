---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0700653d29f90510b5049b3ae3823b45340f2f9fc7c80b1a2cd531a181d0c248
title: Configure Action Consent Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/global_consent_action_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.global_consent_action_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 435693b4b5c50e1fa04d3d4f192a8361864d867a985e0b78fd3c0f12fa9aa851
description: Select which attributes appear on the individual consent record page for Action Consent.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Configure Action Consent Records

Select which attributes appear on the individual consent record page for Action Consent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d26110e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26110e66 ">To configure action consent records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26110e66 ">Manage Global Consent</td>

          </tr>
        </tbody>
      </table>

This setting controls the individual record view for Action Consent. Any custom attributes you configured earlier are available to include.

1. From the App Launcher, find and select **Privacy Center**, and then select the **Global Consent** tab.
2. Under **Configuration**, select **Guided Consent Management Layouts**.
3. Open the **Action Consent** layout.
4. Go to the **Record Configuration** section.
5. Under **Fields and Values Displayed**, select the attributes to appear on the individual consent record page, including any custom attributes.
6. Save your changes.

#### See Also

- [Configure Consent Export Settings](https://help.salesforce.com/s/articleView?id=xcloud.global_consent_export.htm&type=5&language=en_US)