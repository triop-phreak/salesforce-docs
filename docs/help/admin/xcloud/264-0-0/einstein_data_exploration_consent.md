---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f2801a8c706641e5b4fa6c909dcbec26619c39265f70dfa419d8ed6fe899d0c
title: Allow Data Analysis with Einstein Data Exploration Consent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/einstein_data_exploration_consent.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.einstein_data_exploration_consent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f66f0594aec73e30e924985a236366184f721ed546a429a8251eb4c7922b999e
description: Use Einstein Data Exploration Consent to manage project and object permissions for Salesforce data scientists. With this access, Salesforce can develop and improve your Einstein features. For example, you can see the content that your customers pay attention to and find patterns to best advertise your products or services.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Allow Data Analysis with Einstein Data Exploration Consent

Use Einstein Data Exploration Consent to manage project and object permissions for Salesforce data scientists. With this access, Salesforce can develop and improve your Einstein features. For example, you can see the content that your customers pay attention to and find patterns to best advertise your products or services.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19200e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19200e49 ">To grant access to apps and objects in Einstein Data Exploration Consent:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19200e49 ">Data Exploration</td>
          </tr>
        </tbody>
      </table>

To grant project and object permissions in Salesforce requires a pilot program agreement with Salesforce. To participate in a pilot program, contact your Salesforce Account Executive.

To grant access to projects and objects:

1. From Setup, in the Quick Find box, enter **Einstein Data Exploration Consent**, and then select **Einstein Data Exploration Consent**.
2. Find the project that you want Salesforce data scientists to access. In this example, the project is Use Case Explorer.
3. Select **Edit Settings**.
    
    ![The Einstein Data Exploration Consent screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/data_protection_and_privacy/images/einstein_data_exploration.png)
4. Under Access Denied, select the objects that you want to grant access to and use the arrow to move them to the **Access Granted** column.
5. Enable **Project Status**.
6. **Save** your changes.
7. Tell your Salesforce pilot program contact that you granted project and object permissions.
    
    ![The Edit Consent Settings screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/data_protection_and_privacy/images/einstein_consent_settings.png)