---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dfea4e6609a5a9f289280b3d513b8ea61241854b6fbd8243b294a81cc751cd68
title: Set Up Complaint Intake for Investigative Case Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_set_up_complaint_intake_justice_investigative_cases.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_set_up_complaint_intake_justice_investigative_cases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae52bb355e7e0c716a80765875c6b8707bf53577676bd0893d6006f8f9f74ab6
description: Deploy the Discovery Framework sample template and activate the Complaint Intake and other required Omniscripts.
products:
  - Public Sector
release: "264"
---
# Set Up Complaint Intake for Investigative Case Management

Deploy the Discovery Framework sample template and activate the Complaint Intake and other required Omniscripts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28312e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28312e63 ">To enable Discovery Framework:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28312e63 ">
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28312e63 ">To configure Omnistudio Settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28312e63 ">
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28312e63 ">To customize Omniscripts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28312e63 ">OmniStudio Admin</td>

          </tr>
        </tbody>
      </table>

## Deploy the Discovery Framework Sample Template for Investigative Cases

Enable Discovery Framework and deploy the Public Sector Justice and Investigative Case Management template to make the required Omniscripts and assessment questions available on your benefit assistance portal.

1. From Setup, in the Quick Find box, enter Discovery Framework, and then, under Discovery Framework, select **General Settings**.
2. Make sure that Discovery Framework is enabled.
3. Turn on Enhanced Questions, Import or Export, and Sample Templates.
    
    Next, deploy the Discovery Framework sample template for investigative cases.
4. From Setup, in the Quick Find box, enter Discovery Framework Sample Templates, and then select **Discovery Framework Sample Templates**.
5. **Optional:** To see the assessment questions and Omniscripts that are included in the template, click **View Details**.
6. For the Public Sector Justice and Investigative Case Management template, click **Deploy**.
7. **Optional:** To check the progress, go to the Deployment Status Setup page.

## Activate the Complaint Intake Omniscripts

Activate the Omniscript flows that capture complaints related to investigative cases.

1. From the App Launcher, find and select **Omniscripts**.
2. Expand **CaseProceeding/ComplaintIntake** and then select **Complaint Intake (Version 1)**.
3. Click **New Version** and then click **Activate Version**.
4. From the Omniscripts page, activate the available version, Version 1, of these Omniscripts.
    - CaseProceeding/Allegations
    - CaseProceeding/ParticipantDetails
    - CaseProceeding/RCVDetails

#### See Also

- [Discovery Framework and Assessments](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_setup_and_configure_discovery_framework.htm&type=5&language=en_US)