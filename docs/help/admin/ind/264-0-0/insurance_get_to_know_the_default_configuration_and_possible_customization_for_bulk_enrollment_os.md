---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d1f5c6c57344fc7aea7ac8a0145d5fe32a6dc4c93a89347684b61a135db973c
title: Get to Know the Default Configuration and Possible Customization for Bulk Enrollment OmniScript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_get_to_know_the_default_configuration_and_possible_customization_for_bulk_enrollment_os.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_get_to_know_the_default_configuration_and_possible_customization_for_bulk_enrollment_os.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 489d42fdd6b2db3c574a5922a40e817e202051a29cdf49581e80b21331c5abe9
description: Understand the default configuration of bulk enrollment OmniScript and customize it according to your business requirement.
products:
  - Insurance
release: "264"
---
# Get to Know the Default Configuration and Possible Customization for Bulk Enrollment OmniScript

Understand the default configuration of bulk enrollment OmniScript and customize it according to your business requirement.

## Configure an Enrollment Workflow in an OmniScript

Create an OmniScript that walks users through uploading census data for Group Benefits enrollments and that creates the related objects in the Salesforce data model.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:40%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d28927e46">
              <p style="margin-bottom:0;">Typical Steps in an Enrollment Workflow OmniScript</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Typical Steps in an Enrollment Workflow OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e46 ">
              <p style="margin-bottom:0;">1</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e46 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e46 ">
              <p style="margin-bottom:0;">Data Mapper Extract Action retrieves details about the Account and Contract objects. <code>AccountId</code> is used as input for the OmniScript.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Typical Steps in an Enrollment Workflow OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e46 ">
              <p style="margin-bottom:0;">2</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e46 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e46 ">
              <p style="margin-bottom:0;">Data Raptor Post Action uses data collected in the previous step to create a Group Census object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Typical Steps in an Enrollment Workflow OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e46 ">
              <p style="margin-bottom:0;">3</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e46 ">
              <div>
                <img style="width:250px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_osenrollflowsfdatamodel_st3_300.png" alt="setCensusId OmniScript step">
              </div>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e46 ">
              <p style="margin-bottom:0;">Set Values step sets <code>censusId</code> to a variable based on the response in the previous step.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Typical Steps in an Enrollment Workflow OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e46 ">
              <p style="margin-bottom:0;">4</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e46 ">
              <div>
                <img style="width:250px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_osenrollflowsfdatamodel_st4_300.png" alt="UploadandReview OmniScript step">
              </div>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e46 ">
              <p style="margin-bottom:0;">Step with the insOsEnrollmentCensus Lightning web component prompts users to
                upload censusMembers data using a CSV file. See <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_get_to_know_the_default_configuration_and_possible_customization_for_bulk_enrollment_os.htm&amp;release=264.0.0&amp;type=5">Input Parameters</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Typical Steps in an Enrollment Workflow OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e46 ">
              <p style="margin-bottom:0;">5</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e46 ">
              <div>
                <img style="width:250px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_osenrollflowsfdatamodel_st5_300.png" alt="clearErrorList OmniScript step">
              </div>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e46 ">
              <p style="margin-bottom:0;">Set Values step sets missing data values counts to 0. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Typical Steps in an Enrollment Workflow OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e46 ">
              <p style="margin-bottom:0;">6</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e46 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e46 ">
              <p>Action Block that includes:
              </p>
              <ul>
                <li>
                  <p><code>updateContractCensus</code>: Omnistudio Data Mapper Post Action uses data collected in the previous step to update the Group Census Member Plan object.</p>
                </li>

                <li>
                  <p><code>setMemberRatingFacts</code>: Remote Action calls the <code>InsCensusServiceStd.setMemberRatingfacts()</code> service to set <code>AttributeSelectedValues</code> for each of the censusMembers.</p>
                </li>

                <li>
                  <p><code>createAccounts</code>: Remote Action calls the <code>InsCensusServiceStd.createUpdateAccounts()</code> service to create Person Accounts for each of the censusMembers. If Person Accounts aren't enabled in your org, use <code>InsCensusServiceStd.createContacts()</code> instead.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Typical Steps in an Enrollment Workflow OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e46 ">
              <p style="margin-bottom:0;">7</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e46 ">
              <div>
                <img style="width:250px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_osenrollflowsfdatamodel_st10_300.png" alt="setConfirmationData OmniScript step">
              </div>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e46 ">
              <div>
                <p>Set Values step prepares <code>parentObj</code> JSON that's sent to the FlexCard used in the last <code>EnrollmentComplete</code> OmniScript step. For example: </p>
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">"parentObj": {
  "accId": "%ContextId%",
  "timenow": "=NOW()",
  "timenowplusone": "=MOMENT(NOW()).add(2, 'minutes')",
  "userid": "%userId%"
}</code></pre>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Typical Steps in an Enrollment Workflow OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e46 ">
              <p style="margin-bottom:0;">8</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e46 ">
              <div>
                <img style="width:250px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_osenrollflowsfdatamodel_st11_300.png" alt="createPolicies OmniScript step">
              </div>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e46 ">
              <p style="margin-bottom:0;">Remote Action calls the <code>InsEnrollmentServiceStd.enrollMembers()</code> service to enroll each of the censusMembers in their selected plans.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Typical Steps in an Enrollment Workflow OmniScript" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e46 ">
              <p style="margin-bottom:0;">9</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e46 ">
              <div>
                <img style="width:250px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_osenrollflowsfdatamodel_st12_300.png" alt="EnrollmentComplete OmniScript step">
              </div>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e46 ">
              <p style="margin-bottom:0;">Step uses a FlexCard with input from the <code>setConfirmationData</code> step, and confirms the process is done. Configure a FlexCard to use for this step.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input Parameters

In your enrollment workflow OmniScript, specify input parameters for the insOsEnrollmentCensus Lightning web component properties.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28927e362">
              <p style="margin-bottom:0;">Input Property</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28927e368">
              <p style="margin-bottom:0;">Required</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28927e374">
              <p style="margin-bottom:0;">Default</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28927e380">
              <p style="margin-bottom:0;">Purpose</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e362 ">
              <p style="margin-bottom:0;">contract-id</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e368 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>

            <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e374 ">
              <p style="margin-bottom:0;">—</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e380 ">
              <p style="margin-bottom:0;">Retrieve the enrollment plans/census info.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e362 ">
              <p style="margin-bottom:0;">census-id</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e368 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>

            <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e374 ">
              <p style="margin-bottom:0;">—</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e380 ">
              <p style="margin-bottom:0;">Retrieve the members.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e362 ">
              <p style="margin-bottom:0;">items-per-page</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e368 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e374 ">
              <p style="margin-bottom:0;">10</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e380 ">
              <p style="margin-bottom:0;">Determines the number of employees to display on a page. The maximum number of employees per page is 15.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e362 ">
              <p style="margin-bottom:0;">fieldset-name</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e368 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e374 ">
              <p style="margin-bottom:0;">StandardFieldset</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e380 ">
              <p style="margin-bottom:0;">Fieldset used when editing census member details to get the fields for uploading members.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e362 ">
              <p style="margin-bottom:0;">plan-fieldset-name</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e368 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e374 ">
              <p style="margin-bottom:0;">—</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e380 ">
              <p style="margin-bottom:0;">Fieldset used for retrieving the fields from group census member plan object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e362 ">
              <p style="margin-bottom:0;">column-fieldset</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e368 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e374 ">
              <p style="margin-bottom:0;">GroupCensusMemberList</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e380 ">
              <p style="margin-bottom:0;">Fieldset used for columns in the tree grid.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e362 ">
              <p style="margin-bottom:0;">census-template-name</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e368 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e374 ">
              <p style="margin-bottom:0;">/resource/insOsFlowCensusTemplate</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e380 ">
              <p style="margin-bottom:0;">URL where the census template is stored.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e362 ">
              <p style="margin-bottom:0;">batch-size</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e368 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e374 ">
              <p style="margin-bottom:0;">1000</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e380 ">
              <p style="margin-bottom:0;">Count of census records in a batch.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e362 ">
              <p style="margin-bottom:0;">parallel-batch-size</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e368 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e374 ">
              <p style="margin-bottom:0;">5</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e380 ">
              <p style="margin-bottom:0;">Count of parallel requests of a batch job to upload member data.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e362 ">
              <p style="margin-bottom:0;">view-plan-coverage</p>
            </td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e368 ">
              <p style="margin-bottom:0;">No</p>
            </td>

            <td data-label="Default" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e374 ">
              <p style="margin-bottom:0;">FALSE</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d28927e380 ">
              <p style="margin-bottom:0;">When set to TRUE, this property enables coverages selection in CSV file and also displays the selected coverages for each member.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Considerations for Using Bulk Enrollment OmniScript

- The Integration Procedure in the sample OmniScript calls the `InsEnrollmentServiceStd:enrollMembersAsync` service. Add or remove remote options from the Intergration Procedure based on your requirements.
- The group account may have multiple active contracts and expired contracts. The contract that's active and has been modified most recently is used for enrollment. You may choose to update the logic or provide a specific contract by modifying the OmniScript.
- If there's no existing census, the census is created and saved in the **Enrollment Census** field of the Insurance Contract, This census ID is used to fetch the same census for multiple enrollment processes throughout the year for a given contract.
- To avoid creating duplicate policies, the same census must be used, and do not delete the records from the Group Census Member and Group Census Member Plan entities.
- In the Enrollment Census LWC, you'll see all the member records in the census, including members who are enrolled previously. You can modify the OmniScript to provide a unique census ID for each enrollment.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note Ensure not to include member details of already enrolled members in the enrollment CSV file for the current enrollment process.