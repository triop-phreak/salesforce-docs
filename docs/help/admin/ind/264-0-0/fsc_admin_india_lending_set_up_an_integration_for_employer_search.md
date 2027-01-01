---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27758acddce69bbcd03f4fec041568f71b7c32431fcb078028dc1049b21855c4
title: Set Up an Integration for Employer Search and Employees' Provident Fund Organisation (EPFO) Status Check
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_an_integration_for_employer_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_an_integration_for_employer_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59a55333e2a14148133cda49cc5b8bd015095d179aa47e2d7a1708e733aaaa8a
description: To find out an employer's Employee Provident Fund (EPF) registration and exemption status by searching with the employer name, set up an integration. This integration definition is automatically invoked during the In-Review stage of the Applicant by using Stage Management.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration for Employer Search and Employees' Provident Fund Organisation (EPFO) Status Check

To find out an employer's Employee Provident Fund (EPF) registration and exemption status by searching with the employer name, set up an integration. This integration definition is automatically invoked during the In-Review stage of the Applicant by using Stage Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d211600e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d211600e60 ">To create integration definitions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d211600e60 ">IndustriesIntegrationFwk</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d211600e60 ">To create or update an integration procedure, Data Mapper, or
              Omniscript:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d211600e60 ">
              <p>OmniStudio Admin permission
                set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital Lending India Admin User</p>
            </td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter integration definitions, and then select **Integration Definitions**.
2. Create an integration definition.
    1. Click **\+ New**.
    2. Select **External Services Defined** as the type.
    3. Enter DigitalLendingIndiaEmployerSearchIntegDef as the name of the integration definition.
    4. Enter the name of the registered external service that you want to use to connect to an external API.
    5. For action, select the method or the operation of the service provider API to be called to search for the employer by name.
    6. Select **DigitalLendingIndiaEmployerSearchRequest** as the input processor.
3. Save your changes, and activate the integration definition.

The DigitalLendingIndiaEmployerSearchRequest input processor calls these Data Mappers.

- DigitalLendingIndiaGetEmploymentDetails
- DigitalLendingIndiaCreateEmployerSearchRequest

#### See Also

- [Example: Stage Management Plan for Applicant](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_example_stage_management_plan_for_applicant.htm&release=264.0.0&type=5 "Define the stages for the Applicant object. Use Stage Management to configure when and how you want an applicant record to move from one stage to another. Define the steps to be performed when an applicant record moves to a particular stage.")