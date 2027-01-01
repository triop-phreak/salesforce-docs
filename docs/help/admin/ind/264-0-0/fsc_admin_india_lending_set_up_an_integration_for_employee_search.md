---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c869f6c300858fd09f8d87bf052c426c427e56d8387cbdb5678aa040de611b67
title: Set Up an Integration for Employee Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_an_integration_for_employee_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_an_integration_for_employee_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78014f4bc763a7422033bdaf3f12aaec880e9b852e061e2bda9fa03760501fcf
description: To confirm an employee's employment with the employer in the last three months by searching for the employee by name and checking the EPF details, set up an integration. This integration definition is automatically invoked during the In-Review stage of the Applicant by using Stage Management.
products:
  - Financial Services
release: "264"
---
# Set Up an Integration for Employee Search

To confirm an employee's employment with the employer in the last three months by searching for the employee by name and checking the EPF details, set up an integration. This integration definition is automatically invoked during the In-Review stage of the Applicant by using Stage Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d341816e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d341816e60 ">To create integration definitions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d341816e60 ">IndustriesIntegrationFwk</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d341816e60 ">To create or update an integration procedure, Data Mapper, or
              Omniscript:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d341816e60 ">
              <p>OmniStudio Admin permission set </p>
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
    3. Enter DigitalLendingIndiaEmployeeSearchIntegDef as the name of the integration definition.
    4. Enter the name of the registered external service that you want to use to connect to an external API.
    5. For action, select the method or the operation of the service provider API to be called to search for the employee by name.
    6. Select **DigitalLendingIndiaEmployeeSearchRequest** as the input processor.
3. Save your changes, and activate the integration definition.

The DigitalLendingIndiaEmployeeSearchRequest input processor calls the DigitalLendingIndiaCreateEmployeeSearchRequest data mapper.

#### See Also

- [Example: Stage Management Plan for Applicant](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_example_stage_management_plan_for_applicant.htm&release=264.0.0&type=5 "Define the stages for the Applicant object. Use Stage Management to configure when and how you want an applicant record to move from one stage to another. Define the steps to be performed when an applicant record moves to a particular stage.")