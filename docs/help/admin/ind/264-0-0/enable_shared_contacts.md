---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1b34cc4d697b93ea50151811bb736c8c804f4c2ea6cb1f1cd3e8842e773f514
title: Enable Contacts to Relate to Multiple Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/enable_shared_contacts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.enable_shared_contacts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67b0101e6c8bf943ccfa6fbd8851b2bf51b0d851d3f92cb01a03fd9d771157f3
description: Relate a single contact to multiple accounts so you can easily track the relationships between people and organizations. For example, a care provider who is represented as a contact can be related to an organization's primary account as well as to a patient’s person account record.
products:
  - Health
release: "264"
---
# Enable Contacts to Relate to Multiple Accounts

Relate a single contact to multiple accounts so you can easily track the relationships between people and organizations. For example, a care provider who is represented as a contact can be related to an organization's primary account as well as to a patient’s person account record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important Enabling Contacts to Multiple Accounts is required to use person accounts in Health Cloud.

Since Health Cloud uses person accounts to represent patients, you must enable the setting that allows a contact to be related to multiple accounts. By enabling the contacts to be shared with multiple accounts, you ensure that person accounts are available to use in your org.

1. From Setup, in the Quick Find box, enter Account Settings, and then select **Account Settings**
2. Select **Edit**.
3. In the Contacts to Multiple Accounts Setting section of the page, select the checkbox for Allow users to relate a contact to multiple accounts.
4. Save your changes.