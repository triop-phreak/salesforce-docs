---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20b834705f5e2d4bd5fd1846e8e3ba8c3cec90b383a0bb157d4e36208c58c6e0
title: Customize the Wellness Questionnaire
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/safety_cloud_customize_wellnes_questionnaire_hv.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.safety_cloud_customize_wellnes_questionnaire_hv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54dec4f020c6a2f902a74bf408f01c3b7c7a6aa8ed21c0c801fac5a4c86bd140
description: You can customize the Wellness Questionnaire by including the name of the event and the first and last name of the individual who is filling it out.
products:
  - Salesforce Platform
release: "264"
---
# Customize the Wellness Questionnaire

You can customize the Wellness Questionnaire by including the name of the event and the first and last name of the individual who is filling it out.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5418e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5418e60 ">To install a package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5418e60 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

To customize the Wellness Questionnaire, complete these steps.

1. Activate the version on the top right of the page.
2. Generate the URL for the questionnaire by clicking **Send**.
3. Customize the questionnaire by parameterizing the URL.
    
    You can customize the survey by passing URL parameters for variables, such as the Event Name and Attendee First and Last Name.
    
    **Parameterized URL Example:**
    
    ```
    
    https://connect-force-2871-dev-ed.my.salesforce.com/survey/runtimeApp.app?invitationId=0Ki7x0000000xRV
    &surveyName=safetycloud__wellness_questionnaire&UUID=8f2c6871-62e6-4ca1-a24c-a8f69a5a7a04
    &varFirstName=Jane&varLastName=Doe&etc…
    ```

#### See Also

- [Set Up a Wellness Questionnaire for Health Verifications](https://help.salesforce.com/s/articleView?id=service.safety_cloud_setup_wellnes_questionnaire_hv.htm&release=264.0.0&type=5 "You can access and set up a Wellness Questionnaire for Health Verifications.")
- [Configure Data Mappings for the Wellness Questionnaire](https://help.salesforce.com/s/articleView?id=service.safety_cloud_create_wellness_q_datamappings.htm&release=264.0.0&type=5 "The Wellness Questionnaire comes preconfigured with default data mappings that map Wellness Questionnaire survey responses to fields on the Health Verification record. When a respondent submits the Wellness Questionnaire, Safety Cloud generates a Health Verification record and, using the questionnaire’s data mappings, maps the survey responses to the matching fields on the record.")