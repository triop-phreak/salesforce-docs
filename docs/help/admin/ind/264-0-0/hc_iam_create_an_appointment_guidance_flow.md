---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5eba4ccdb713cd683c027f716a7bef2d2e8049752c563d1656d7f9baae4d337
title: Create an Appointment Guidance Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_iam_create_an_appointment_guidance_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_iam_create_an_appointment_guidance_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 311dcab8d8455630125edbde84b9a6eb343c5edf032bcc60ccb2d99df3c3793c
description: Create a custom screen flow that guides call center agents through the process of selecting the correct visit type and resources for a patient’s appointment. After a scheduler completes the appointment guidance steps, the flow sets the visit type, field values, and search preferences for the Intelligent Appointment Management console.
products:
  - Health
release: "264"
---
# Create an Appointment Guidance Flow

Create a custom screen flow that guides call center agents through the process of selecting the correct visit type and resources for a patient’s appointment. After a scheduler completes the appointment guidance steps, the flow sets the visit type, field values, and search preferences for the Intelligent Appointment Management console.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d220966e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e66 ">To open, edit, or create a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e66 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

This documentation outlines how to build individual elements of a screen flow. Following these directions step by step doesn't build a usable flow. Instead, it provides guidance on the elements, variables, screens, and assignments you can use to design your own appointment guidance flow.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Select **Screen Flow**, then click **Create**.
4. Create variables for input values.
    1. From the toolbox, click **Manager**.
    2. Click **New Resource**.
    3. For Resource Type, select **Variable**.
    4. Enter details about one of the required variables in this table.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220966e182">API Name</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220966e185">Data Type</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220966e188">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e182 "><kbd>recordId</kbd></td>

                    <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e185 ">Text</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e188 ">
                      <p style="margin-bottom:0;">The ID of the account that was passed into the flow.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e182 "><kbd>accountId</kbd></td>

                    <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e185 ">Text</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e188 ">The ID of the patient’s account.</td>

                  </tr>
                  <tr class="">
                    <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e182 "><kbd>userId</kbd></td>

                    <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e185 ">Text</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e188 ">The ID of the user who's running the flow.</td>

                  </tr>
                </tbody>
              </table>
        
        If a user runs the flow from an account record, the recordId and accountId values are the same. If a user runs the flow from a different record, such as a clinical service request, the values differ. The recordId is the ID of the record the user ran the flow from, and the accountId is the ID of the patient’s account record.
    5. Select **Available for input**.
    6. Save your work by clicking **Done**.
    7. Repeat these steps for each required variable.
5. Create an Assignment element that sets values for the recordId and accountId variables you created in the previous step.
    1. From the flow canvas, add an **Assignment** element.
    2. Enter a label, for example Set Record ID and Account ID.
    3. Set variable values for the recordId and accountId variables. After you set the value for recordId, click **Add Assignment** and set the value for accountId.
        
          
        | Variable | Operator | Value |
        | --- | --- | --- |
        | recordId | **Equals** | Select Account from the Record (Single) Variables section, then select **Id**. |
        | accountId | **Equals** | **recordId** |
    4. Save your work by clicking **Done**.
6. Create a Get Records element that retrieves records for the patient.
    1. From the flow canvas, add a **Get Records** element.
    2. Enter a label, for example Get Patient Record.
    3. In the Object field select **Account**.
    4. In the Filter Account Records Condition Requirements select **All Conditions are Met (AND)**.
    5. In Field, type Id, then select **Id**.
    6. In the Operator field select **Equals**.
    7. In the Value field select recordId from the Variable section.
    8. In How Many Records to Store select **Only the first record**.
    9. In How to Store Record Data select **Automatically store all fields**.
    10. Save your work by clicking **Done**.
7. Create a Screen element that asks the call center agent a question.
    1. In the flow Canvas, add a **Screen** Element.
    2. Enter a Label. This label is for the name of the question, not the actual question. API name is automatically populated.
    3. Create a question by clicking and dragging components to the screen. For example, add a Display Text component to display the question text such as “Is this appointment for an annual visit?”. Add a Picklist component with a “Yes” and “No” choice for the call center agent to input the reply.
    4. Save your work by clicking **Done**.
    5. Repeat this step for each question in your flow.
8. Create a Decision element that uses a record or answers from screen input to determine a flow path.
    1. From the flow canvas, add a **Decision** element.
    2. Enter a label, for example Provider Decision.
    3. In the Outcome Details section, use the fields retrieved from the record or the answers to the questions to create the different branches of the decision. For example, in the resource field you can retrieve the patient’s gender from the patient record or ask for the patient’s gender in a question. One outcome applies if the gender is female, another if it's male, and the Default Outcome applies if neither is selected in the patient’s record.
    4. Save your work by clicking **Done**.
    5. Repeat these steps to create additional decisions.
9. Create variables that store provider preferences and make the values available for output.
    1. From the toolbox, create a variable resource as you did in the previous step.
    2. For each flow output variable, enter the API Name listed in the table.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>API Name</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Provider Preference Field Name</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><kbd>providerName</kbd></td><td class="slds-cell-wrap" style="vertical-align:top;">Provider Name</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><kbd>facilityName</kbd></td><td class="slds-cell-wrap" style="vertical-align:top;">Facility Name</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><kbd>specialty</kbd></td><td class="slds-cell-wrap" style="vertical-align:top;">Specialty</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><kbd>visitTypeId</kbd></td><td class="slds-cell-wrap" style="vertical-align:top;">VisitType</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><kbd>providerGender</kbd></td><td class="slds-cell-wrap" style="vertical-align:top;">Provider Gender</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><kbd>languagesSpoken</kbd></td><td class="slds-cell-wrap" style="vertical-align:top;">Language Spoken</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><kbd>channel</kbd></td><td class="slds-cell-wrap" style="vertical-align:top;">Channel</td></tr></tbody></table>
    3. Create other variables based on your business needs. You can create variables for standard and custom fields that are mapped to the Care Provider Searchable Field object.
    4. In the Data Type field, select the data type of the field.
    5. Select **Available for output**.
    6. Save your work by clicking **Done**.
    7. Repeat these steps for each output variable you plan to use to set filters in the provider preferences panel.
10. Create an Assignment element that sets values for the output variables.
    1. From the flow canvas, add an **Assignment** element.
    2. Enter a label, for example Assign Provider Gender.
    3. In the Variable field select one of the output variables you created.
    4. In the Operator field select **Equals**.
    5. In the Value field, type in the value you want to use to set the filters in the provider preferences panel.
    6. Save your work by clicking **Done**.
    7. Repeat these steps for each output variable you plan to use to set filters in the provider preferences panel.
11. To incorporate ​​advanced scheduling workflows into appointment guidance, create variables that store relevant information and make the values available for output.
    1. From the toolbox, create a variable resource as you did in the previous step.
    2. Enter variable details listed in the tables. For Data Type, select **Text** unless otherwise noted. For each variable, select **Available for output**.
        
        Appointment guidance flows support multi-step scheduling with a single resource only, not multiple resources.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d220966e844">Scheduling Output Variables</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Scheduling Output Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e844 "><strong>API Name</strong></td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e844 "><strong>Preference Field Name</strong></td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e844 "><strong>Sample Value</strong></td>

                  </tr>
                  <tr class="">
                    <td data-label="Scheduling Output Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e844 "><kbd>timeZone</kbd></td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e844 ">Time Zone</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e844 ">America/New_York</td>

                  </tr>
                </tbody>
              </table>
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:25%">
                  <col style="width:25%">
                  <col style="width:25%">
                  <col style="width:25%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="colgroup" class="slds-cell-wrap" colspan="4" style="vertical-align:top;" id="d220966e901">Asset Scheduling Output Variables</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Asset Scheduling Output Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e901 "><strong>API Name</strong></td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e901 "><strong>Asset Preference Field Name</strong></td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e901 "><strong>Possible Values </strong></td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e901 "><strong>Sample Values</strong></td>

                  </tr>
                  <tr class="">
                    <td data-label="Asset Scheduling Output Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e901 "><kbd>schedulingOption</kbd></td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e901 ">Scheduling Option</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e901 ">Asset, Provider</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e901 ">-</td>

                  </tr>
                  <tr class="">
                    <td data-label="Asset Scheduling Output Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e901 "><kbd>assetName</kbd></td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e901 ">Asset Name</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e901 ">Asset.Name</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e901 ">-</td>

                  </tr>
                  <tr class="">
                    <td data-label="Asset Scheduling Output Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e901 ">
                      <p><kbd>assetTypeId</kbd></p>
                      <p style="margin-bottom:0;">For Data Type, select <strong class="uicontrol">Multi-Select Picklist</strong>. Also
                        select <strong class="uicontrol">Allow multiple values (collection)</strong>.</p>
                    </td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e901 ">Asset Types</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e901 ">Comma-separated list of AssetType.Id values</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e901 ">1FwZ6000000008aKAA, 1FwZ6000000008iKAB</td>

                  </tr>
                  <tr class="">
                    <td data-label="Asset Scheduling Output Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e901 "><kbd>facilityName</kbd></td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e901 ">Facility Name</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e901 "> -</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e901 ">-</td>

                  </tr>
                  <tr class="">
                    <td data-label="Asset Scheduling Output Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e901 "><kbd>visitTypeId</kbd></td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e901 ">Visit Type</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e901 ">WorkType.Id</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e901 ">08qZ60000004CZRIA2</td>

                  </tr>
                </tbody>
              </table>
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:25%">
                  <col style="width:25%">
                  <col style="width:25%">
                  <col style="width:25%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="colgroup" class="slds-cell-wrap" colspan="4" style="vertical-align:top;" id="d220966e1043">Multi-Step Scheduling Output Variables</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Multi-Step Scheduling Output Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1043 "><strong>API Name</strong></td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1043 "><strong>Resource Preference Field Name</strong></td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1043 "><strong>Possible Values </strong></td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1043 "><strong>Sample Values</strong></td>

                  </tr>
                  <tr class="">
                    <td data-label="Multi-Step Scheduling Output Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1043 "><kbd>schedulingMode</kbd></td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1043 ">Scheduling Mode</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1043 ">Multi-Step</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1043 ">-</td>

                  </tr>
                  <tr class="">
                    <td data-label="Multi-Step Scheduling Output Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1043 "><kbd>workTypeProcedureID</kbd></td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1043 ">WorkType Procedure</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1043 ">WorkProcedure.Id</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1043 ">0uVZ600000000CjMAI</td>

                  </tr>
                </tbody>
              </table>
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:25%">
                  <col style="width:25%">
                  <col style="width:25%">
                  <col style="width:25%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="colgroup" class="slds-cell-wrap" colspan="4" style="vertical-align:top;" id="d220966e1125">Multi-Resource Scheduling Output
                      Variables</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Multi-Resource Scheduling Output Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1125 "><strong>API Name</strong></td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1125 "><strong>Resource Preference Field Name</strong></td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1125 "><strong>Possible Values </strong></td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1125 "><strong>Sample Values</strong></td>

                  </tr>
                  <tr class="">
                    <td data-label="Multi-Resource Scheduling Output Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1125 "><kbd>schedulingMode</kbd></td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1125 ">Scheduling Mode</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1125 ">Multi-Resource</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1125 ">-</td>

                  </tr>
                  <tr class="">
                    <td data-label="Multi-Resource Scheduling Output Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1125 "><kbd>facilityID</kbd></td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1125 ">Facility</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1125 ">Care Provider Searchable Field</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1125 ">-</td>

                  </tr>
                  <tr class="">
                    <td data-label="Multi-Resource Scheduling Output Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1125 ">
                      <p><kbd>providerIds</kbd></p>
                      <p style="margin-bottom:0;">To accept multiple providers, for Data Type, select
                        <strong class="uicontrol">Multi-Select Picklist</strong>. Also select
                        <strong class="uicontrol">Allow multiple values (collection)</strong>.
                      </p>
                    </td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1125 ">Provider IDs</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1125 ">Care Provider Searchable Field</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1125 ">-</td>

                  </tr>
                  <tr class="">
                    <td data-label="Multi-Resource Scheduling Output Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1125 ">
                      <p><kbd>assetIds</kbd></p>
                      <p style="margin-bottom:0;">To accept multiple assets, for Data Type, select <strong class="uicontrol">Multi-Select
                          Picklist</strong>. Also select <strong class="uicontrol">Allow multiple values
                          (collection)</strong>.</p>
                    </td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1125 ">Asset IDs</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1125 ">Asset.Id</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1125 ">02iZ60000005AINIA2</td>

                  </tr>
                </tbody>
              </table>
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d220966e1260">Recurring Scheduling Output Variables</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Recurring Scheduling Output Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1260 "><strong>API Name</strong></td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1260 "><strong>Resource Preference Field Name</strong></td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1260 "><strong>Possible Values </strong></td>

                  </tr>
                  <tr class="">
                    <td data-label="Recurring Scheduling Output Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1260 "><kbd>schedulingMode</kbd></td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1260 ">Scheduling Mode</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1260 ">Recurring</td>

                  </tr>
                  <tr class="">
                    <td data-label="Recurring Scheduling Output Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1260 ">
                      <p><kbd>startDate</kbd></p>
                      <p style="margin-bottom:0;">For Data Type, select <strong class="uicontrol">Date</strong>. </p>
                    </td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1260 ">Start Date</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1260 ">-</td>

                  </tr>
                  <tr class="">
                    <td data-label="Recurring Scheduling Output Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1260 ">
                      <p><kbd>endDate</kbd></p>
                      <p style="margin-bottom:0;">For Data Type, select <strong class="uicontrol">Date</strong>. </p>
                    </td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1260 ">End Date</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1260 ">-</td>

                  </tr>
                  <tr class="">
                    <td data-label="Recurring Scheduling Output Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1260 ">
                      <p><kbd>occurrence</kbd></p>
                      <p style="margin-bottom:0;">For Data Type, select <strong class="uicontrol">Number</strong>. For Decimal Places,
                        enter <kbd>0</kbd>, and for Default Value, enter
                        <kbd>1</kbd>.
                      </p>
                    </td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1260 ">Occurrence</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1260 ">-</td>

                  </tr>
                  <tr class="">
                    <td data-label="Recurring Scheduling Output Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1260 "><kbd>frequency</kbd></td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1260 ">Frequency</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1260 ">Daily, Weekly, Monthly</td>

                  </tr>
                  <tr class="">
                    <td data-label="Recurring Scheduling Output Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1260 ">
                      <p><kbd>repeats</kbd></p>
                      <p style="margin-bottom:0;">For Data Type, select <strong class="uicontrol">Number</strong>. For Decimal Places,
                        enter <kbd>0</kbd>, and for Default Value, enter
                        <kbd>1</kbd>.
                      </p>
                    </td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1260 ">Repeats</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1260 ">-</td>

                  </tr>
                  <tr class="">
                    <td data-label="Recurring Scheduling Output Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1260 "><kbd>providerId</kbd></td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1260 ">Provider ID</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1260 ">Care Provider Searchable Field</td>

                  </tr>
                  <tr class="">
                    <td data-label="Recurring Scheduling Output Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1260 "><kbd>assetId</kbd></td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1260 ">Asset ID</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1260 ">Asset.Id</td>

                  </tr>
                </tbody>
              </table>
    3. Save your work by clicking **Done**.
12. If your flow includes one or more advanced scheduling workflows, add paths to determine which workflow to use.
    
    1. Add Decision elements such as these to determine whether to schedule a provider or an asset.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:25%">
                  <col style="width:25%">
                  <col style="width:25%">
                  <col style="width:25%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220966e1482">Decision Element</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220966e1485">Condition</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220966e1488">Decision Outcome</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220966e1491">Next Steps in the Flow</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Decision Element" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d220966e1482 ">Is Scheduling Mode Set?</td>

                    <td data-label="Condition" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d220966e1485 ">SchedulingMode Is Blank False</td>

                    <td data-label="Decision Outcome" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1488 ">Yes</td>

                    <td data-label="Next Steps in the Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1491 ">Decision elements that determine which advanced scheduling workflow to
                      use. For details, see the next table. </td>

                  </tr>
                  <tr class="">
                    <td data-label="Decision Outcome" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1488 ">No</td>

                    <td data-label="Next Steps in the Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1491 ">Is Scheduling Option Set? Decision element</td>

                  </tr>
                  <tr class="">
                    <td data-label="Decision Element" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d220966e1482 ">Is Scheduling Option Set?</td>

                    <td data-label="Condition" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d220966e1485 ">SchedulingOption Is Blank False</td>

                    <td data-label="Decision Outcome" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1488 ">Yes</td>

                    <td data-label="Next Steps in the Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1491 ">Is Scheduling Option Asset? Decision element</td>

                  </tr>
                  <tr class="">
                    <td data-label="Decision Outcome" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1488 ">No</td>

                    <td data-label="Next Steps in the Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1491 ">
                      <p>Set Provider Filters Assignment element</p>
                      <p style="margin-bottom:0;">Perform Search</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Decision Element" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d220966e1482 ">Is Scheduling Option Asset?</td>

                    <td data-label="Condition" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d220966e1485 ">SchedulingOption Equals Asset</td>

                    <td data-label="Decision Outcome" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1488 ">Yes</td>

                    <td data-label="Next Steps in the Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1491 ">
                      <p>Set Asset Filters Assignment element</p>
                      <p style="margin-bottom:0;">Perform Search</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Decision Outcome" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1488 ">No</td>

                    <td data-label="Next Steps in the Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1491 ">-</td>

                  </tr>
                </tbody>
              </table>
    2. Add Decision elements such as these to determine whether to use multi-step scheduling, multi-resource scheduling, or recurring scheduling. These paths apply if the decision outcome for the Is Scheduling Mode Set? Decision element is Yes.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220966e1614">Decision Element</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220966e1617">Condition</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220966e1620">Decision Outcome</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220966e1623">Next Steps in the Flow</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Decision Element" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d220966e1614 ">Is Multi-Step Mode? </td>

                <td data-label="Condition" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d220966e1617 ">SchedulingMode Equals Multi-Step</td>

                <td data-label="Decision Outcome" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1620 ">Yes</td>

                <td data-label="Next Steps in the Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1623 ">
                  <p>Is Work Type Procedure Set? Decision element</p>
                  <p>Display Select Work Type screen or Display Work Type screen</p>
                  <p style="margin-bottom:0;">Perform Search</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Decision Outcome" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1620 ">No</td>

                <td data-label="Next Steps in the Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1623 ">Is Recurring Mode? Decision element</td>

              </tr>
              <tr class="">
                <td data-label="Decision Element" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d220966e1614 ">Is Recurring Mode?</td>

                <td data-label="Condition" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d220966e1617 ">SchedulingMode Equals Recurring</td>

                <td data-label="Decision Outcome" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1620 ">Yes</td>

                <td data-label="Next Steps in the Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1623 ">
                  <p>Are Required Search Filters Set? Decision element</p>
                  <p>Display Select Search Filters screen or Verify Search Filters</p>
                  <p style="margin-bottom:0;">Perform Search</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Decision Outcome" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1620 ">No</td>

                <td data-label="Next Steps in the Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1623 ">Is Multi-Resource Mode? Decision element</td>

              </tr>
              <tr class="">
                <td data-label="Decision Element" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d220966e1614 ">Is Multi-Resource Mode?</td>

                <td data-label="Condition" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d220966e1617 ">SchedulingMode Equals Multi-Resource</td>

                <td data-label="Decision Outcome" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1620 ">Yes</td>

                <td data-label="Next Steps in the Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1623 ">
                  <p>Is Visit Type Set? and Is Facility ID Set? Decision elements with Display
                    Multi-Resource Search Screen element as a decision outcome</p>
                  <p>Is Resource Count Within Limit? Decision element with Trim Resource List
                    formula as a decision outcome</p>
                  <p>Set Appointment Resources Assignment element</p>
                  <p style="margin-bottom:0;">Perform Search</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Decision Outcome" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1620 ">No</td>

                <td data-label="Next Steps in the Flow" class="slds-cell-wrap" style="vertical-align:top;" headers="d220966e1623 ">-</td>

              </tr>
            </tbody>
          </table>
13. **Save** and **Activate** the flow.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)
    
    Tip Ensure that a flow deployed to a production org supports advanced scheduling features. In the flow version properties, set the API Version for Running the Flow to 63.0 or later.
14. Give call center agents and care coordinators access to the Appointment Guidance flow:
    1. From Setup, in the Quick Find box, enter Flows, and select **Flows**.
    2. Click ![dropdown button at the end of the line for the flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/actions_button.png) next to your appointment guidance flow, then click **Edit Access**.
    3. Select **Override default behavior and restrict access to enabled profiles or permission sets**.
    4. Move the Call Center Agent and Care Coordinator profiles to the Enabled Profiles list.
    5. **Save** your work.

Open the patient record page in Lightning App Builder and select the Intelligent Appointment Management component. In the appointment guidance section, use the dropdown to select this screen flow.