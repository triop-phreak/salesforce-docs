---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37127a2f8a901d4024639f081f49d26db20126902696e2657667d83d90e659c4
title: Add Assessment Questions in the Report First Notice of Loss for Homeowners Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_add_home_fnol_questions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_home_fnol_questions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e159f01b0ed4a171dfd4ac203384254873f6c9813e3038342a3928ff54929b1
description: Help your service reps capture accurate claim details from homeowners using a pre-built discovery framework sample questionnaire for First Notice of Loss request.
products:
  - Financial Services
release: "264"
---
# Add Assessment Questions in the Report First Notice of Loss for Homeowners Service Process

Help your service reps capture accurate claim details from homeowners using a pre-built discovery framework sample questionnaire for First Notice of Loss request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d124957e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d124957e69 ">To enable Discovery Framework:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d124957e69 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d124957e69 ">To embed an Omniscript in another OmniScript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d124957e69 ">Omnistudio Admin</td>

          </tr>
        </tbody>
      </table>

- Enable the Omnistudio Metadata setting. For more information, see [Enable Omnistudio Metadata API Support](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_omnistudio_metadata_api_support.htm&language=en_US).
- Disable the Omnistudio Managed Package Runtime setting. For more information, see [Disable Managed Package Runtime](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_standard_omnistudio_runtime.htm&language=en_US).

1. Deploy the Discovery Framework Sample Template for Transaction Dispute Management.
    1. From Setup, in the Quick Find box, enter Discovery Framework, and then under Discovery Framework, select **General Settings**.
    2. Enable **Discovery Framework**, **Import or Export**, and **Sample Templates**.
    3. From Setup, in the Quick Find box, enter Discovery Framework Sample Templates, and then select **Discovery Framework Sample Templates**.
    4. To see a list of the assessment questions that are included in the template, next to Insurance Service Request Questionnaire, click **View Details**.
    5. Click **Deploy**.
        
        Wait for the deployment process to complete.
2. Clone and activate the FSCINS/FNOLHomeInsurancePropertyDamageQuestionnaire Omniscript.
    1. From the App Launcher, find and select **Omnistudio**.
    2. In the Omnistudio app, from the navigation bar, select **Omniscripts**.
        
        It can take a little time for the Omniscripts app to open.
    3. Select **FSCINS/FNOLHomeInsurancePropertyDamageQuestionnaire** Omniscript.
    4. Click **New Version**.
    5. Click **Activate Version**.