---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d0c917f0f7109a4eadde29cdc101ef4991e1ca843ea82f606a40e7f9a5dec9b
title: Customize Consent Purpose Picklist Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/global_consent_purpose.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.global_consent_purpose.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 606bc4fd18f33eac05f32e5fbb3f3020b36735030d147978266e52cf16b180e1
description: Define the legal or business reasons that you capture consent, such as a specific data processing action or marketing communication.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Customize Consent Purpose Picklist Values

Define the legal or business reasons that you capture consent, such as a specific data processing action or marketing communication.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d9430e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9430e66 ">To customize consent purpose picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9430e66 ">Manage Global Consent</td>

          </tr>
        </tbody>
      </table>

Unlike Consent Status, the Consent Purpose list is empty by default because these reasons are unique to your company's compliance requirements. Build out the list to match the purposes you want to track.

1. From the App Launcher, find and select **Privacy Center**, and then select the **Global Consent** tab.
2. Under **Configuration**, select **Attribute Management**.
3. In the **Consent Purpose** section, add a value for each legal or business reason you capture consent.
    
    For each value, select a required Consent Type. Select Communication Consent for messaging, such as an email newsletter subscription. Select Action Consent for data processing, such as AI profiling.
4. Save your changes.

#### See Also

- [Configure Additional Attributes](https://help.salesforce.com/s/articleView?id=xcloud.global_consent_attributes.htm&type=5&language=en_US)