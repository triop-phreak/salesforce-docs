---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4d54f79b3fa453965043102ec0b0f9dbb03930d6df198e0e555e14ef62ac1d8
title: Update DocuSign Account Id In Omnistudio Data Mapper
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_update_docusign_account_id.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_update_docusign_account_id.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 175dfc08dea21b56872985d81e205d93cd2bd54080bd91000a7fd3c4fe562e1b
description: Your credentialing specialist can verify whether the DocuSign sent to the provider after primary source verification is signed. Update the default DocuSign Account ID in the Omnistudio Data Mapper Interface with your DocuSign Account ID.
products:
  - Health
release: "264"
---
# Update DocuSign Account Id In Omnistudio Data Mapper

Your credentialing specialist can verify whether the DocuSign sent to the provider after primary source verification is signed. Update the default DocuSign Account ID in the Omnistudio Data Mapper Interface with your DocuSign Account ID.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: </p>
              <p>Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud and Health Cloud for Experience Cloud
                Sites
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41830e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41830e64 ">To edit an Integration Procedure:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41830e64 ">Omnistudio admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Omnistudio Integration Procedures**.
2. Search for and expand **HealthCloudPNM/GetDocuSignStatus**, and then select **DocuSignStatusCheck (Version 1)**.
3. In the Structure panel, select **HealthCloudPNMDocuSignStatusInput** to access its properties.
4. Under Properties, click ![edit](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/hc_edit.png) next to the linked Omnistudio Data Mapper.
    
    In the Omnistudio Data Mapper Configuration, locate the **DocuSignAccountId** field under the output JSON path that contains the default account id.
5. Clone the Omnistudio Data Mapper and assign it a new name, such as HealthCloudPNMDocuSignStatusInput2.
6. Replace the default value of the DocuSignAccountId field with your specific DocuSign Account ID.
7. Go back to the properties section of HealthCloudPNMDocuSignStatusInput and update the Omnistudio Data Mapper name to match the new name assigned during cloning, that is, HealthCloudPNMDocuSignStatusInput2.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note Version control is available for Integration Procedure in the latest version of Omnistudio, so you're not required to update the Data Mapper name in the properties in the final step.