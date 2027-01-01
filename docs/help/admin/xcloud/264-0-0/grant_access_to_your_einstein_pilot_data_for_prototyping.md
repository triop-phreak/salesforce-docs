---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bba32c223043de25e4447527b1402e2506a42d23a7d3536838166bf38bee5f5b
title: Grant Access to Your Einstein Pilot Data for Prototyping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/grant_access_to_your_einstein_pilot_data_for_prototyping.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.grant_access_to_your_einstein_pilot_data_for_prototyping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 629803600466c8cd2e67f8b8def829534587c3e589d182d02326a3c827fe2d77
description: Use Einstein Pilot Consent to manage app and object permissions for Salesforce data scientists. With this access, Salesforce can identify patterns in your customer data and how you can best benefit from Einstein features and products.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Grant Access to Your Einstein Pilot Data for Prototyping

Use Einstein Pilot Consent to manage app and object permissions for Salesforce data scientists. With this access, Salesforce can identify patterns in your customer data and how you can best benefit from Einstein features and products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19860e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19860e49 ">To grant access to apps and objects in Einstein Pilot Consent:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19860e49 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Einstein Pilot Consent, and select **Einstein Pilot Consent**.
2. Find the app that you want Salesforce data scientists to access, and select **Edit Settings**.
3. Under Access Denied, select the objects you want to grant access to and use the arrow to move them to the **Access Granted** column.
    
    ![The Einstein Pilot Consent home page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/data_protection_and_privacy/images/einstein_main_pilot_consent_setup_page.png)
4. Enable **App Status**.
    
    ![The Edit consent settings with the Access Granted column populated.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/data_protection_and_privacy/images/edit_consent_settings.png)
5. Save your changes.