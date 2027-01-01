---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7144d4d6563eb238f9427fe3a181701779a3a81172f608604f43b72051be1880
title: Set Up Email-to-Case for Roster File Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_set_up_email_to_case_for_roster_file_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_set_up_email_to_case_for_roster_file_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64b74450aed51c2d30eff134ec88c4f173fc54c896d4bf1dbfb680080a04e50c
description: Set up Email-to-Case to efficiently manage provider data. When a provider emails a payer with a roster file that contains information about providers that must be added or updated in the payer network’s database, Salesforce automatically creates a case with the attached file, ensuring the information is ready for processing.
products:
  - Health
release: "264"
---
# Set Up Email-to-Case for Roster File Mapping

Set up Email-to-Case to efficiently manage provider data. When a provider emails a payer with a roster file that contains information about providers that must be added or updated in the payer network’s database, Salesforce automatically creates a case with the attached file, ensuring the information is ready for processing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d178716e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178716e66 ">To enable and set up Email-to-Case:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178716e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Prepare your organization to automatically convert incoming provider emails into cases by enabling Email-to-Case and the on-demand service.

Before you enable Email-to-Case: From the Support Settings page in Setup, select a Default Case Owner and an Automated Case User. When you add routing addresses, you can also add custom case ownership preferences that override the default preferences.

1. From Setup, enter Email-to-Case in the Quick Find box, then select **Email-to-Case**.
2. Click **Edit**.
3. Select **Enable Email-to-Case** and click **Save**.
4. Select **Enable On-Demand Service** and click **Save**. This setting allows Salesforce to process your incoming emails.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note
    
    Enabling Email-to-Case creates the **Send Email** quick action on the **Case Feed** in Lightning Experience and Salesforce mobile app. After you enable Email-to-Case, you can’t disable it, but you can update the Email-to-Case settings.