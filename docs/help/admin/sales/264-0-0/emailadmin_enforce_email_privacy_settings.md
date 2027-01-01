---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35fa8f9814c0d9940b634c7155cebf0f52c8fa95337b1126c54c586af8fd0c70
title: Enable the Enforce Email Privacy Settings Preference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/emailadmin_enforce_email_privacy_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.emailadmin_enforce_email_privacy_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 456796892b32a9f13db32b08c7c4ce4bd87557ccccdb1caa0f7a139c8274fb48
description: You can set up Salesforce to respect each recipient’s email privacy preferences, set in the data privacy record based on the Individual object. These preferences apply to contacts, leads, person accounts, and users, and include email tracking and opting out of email.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Enable the Enforce Email Privacy Settings Preference

You can set up Salesforce to respect each recipient’s email privacy preferences, set in the data privacy record based on the Individual object. These preferences apply to contacts, leads, person accounts, and users, and include email tracking and opting out of email.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d129534e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d129534e73 ">To update settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d129534e73 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

All organizations must enable Data Protection and Privacy and select Make data protection details available in records. Complete all the steps detailed in Salesforce Help to fully set up data protection and privacy.

To use email tracking, Lightning Experience organizations must enable Enhanced Email.

1. From Setup, enter Deliverability in the **Quick Find** box, and then select **Deliverability**.
2. In the Data Protection and Privacy section, select **Enforce email privacy settings**.

Email privacy settings, including email tracking, reflect the preferences set from the data privacy record based on the Individual object and the Email Opt Out setting on a contact, lead, or person account detail page.