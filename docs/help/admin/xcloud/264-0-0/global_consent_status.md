---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82a576d83c4178eb43f0e88c4379d31be98b4919ecb6b746b5d49f029e187985
title: Customize Consent Status Picklist Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/global_consent_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.global_consent_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db0642cce2d0722ac6e78bc747c39fd7569ab142b917151cdf373ecc4a5842b3
description: Define the Consent Status picklist values that reflect your privacy states, such as Opt In, Opt Out, Seen, or Pending.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Customize Consent Status Picklist Values

Define the Consent Status picklist values that reflect your privacy states, such as Opt In, Opt Out, Seen, or Pending.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d4333e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4333e66 ">To customize consent status picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4333e66 ">Manage Global Consent</td>

          </tr>
        </tbody>
      </table>

The Consent Status picklist is prepopulated with industry baseline values. Modify, restrict, or add to these values so they match your company's compliance needs.

1. From the App Launcher, find and select **Privacy Center**, and then select the **Global Consent** tab.
2. Under **Configuration**, select **Attribute Management**.
3. In the **Consent Status** section, add, edit, or remove values to match your company's privacy states.
4. Save your changes.

Continue setting up your consent attributes by defining Consent Purpose values and configuring any Additional Attributes.

#### See Also

- [Customize Consent Purpose Picklist Values](https://help.salesforce.com/s/articleView?id=xcloud.global_consent_purpose.htm&type=5&language=en_US)