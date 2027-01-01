---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28aba071059cbe3392a213f22d9fb44c82516e4a9b335b0fb3e8458306fadb72
title: Configure Communication Consent Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/global_consent_comm_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.global_consent_comm_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8f1d41a0d9413a6cfd43fe2556c26b38b5421d85a37ac3470c4b17db5f001d8
description: Select which attributes appear on the individual consent record page for Communication Consent.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Configure Communication Consent Records

Select which attributes appear on the individual consent record page for Communication Consent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d17348e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17348e66 ">To configure communication consent records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17348e66 ">Manage Global Consent</td>

          </tr>
        </tbody>
      </table>

This setting controls the individual record view for Communication Consent. Any custom attributes you configured earlier are available to include.

1. From the App Launcher, find and select **Privacy Center**, and then select the **Global Consent** tab.
2. Under **Configuration**, select **Guided Consent Management Layouts**.
3. Open the **Communication Consent** layout.
4. Go to the **Record Configuration** section.
5. Under **Fields and Values Displayed**, select the attributes to appear on the individual consent record page, including any custom attributes.
6. Save your changes.

#### See Also

- [Configure Action Consent Options](https://help.salesforce.com/s/articleView?id=xcloud.global_consent_action_options.htm&type=5&language=en_US)