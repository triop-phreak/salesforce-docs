---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c689dd3f4d4ee33adee772f6fc72f35799ece4d5d410bdc8e54a4fded30f8856
title: Complaint Intake OmniScript Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_complaint_intake_omniscript_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_complaint_intake_omniscript_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a8d81ac2372e48d954f6d962da1cdd852df73675e5612a2d127d287d5461a5d
description: You can customize the Complaint Intake OmniScript to suit your business needs.
products:
  - Financial Services
release: "264"
---
# Complaint Intake OmniScript Components

You can customize the Complaint Intake OmniScript to suit your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Professional, Enterprise, and Unlimited Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d260107e64">Component Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d260107e67">Component Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d260107e70">What It Does</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d260107e73">What It Calls</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e64 ">SetAccountContext</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e67 ">Integration procedure action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e70 ">
              <p>Retrieves the customer community user’s Account Id from Salesforce when the user logs
                in to a self-service portal and launches the complaint intake process. It also retrieves the
                portal’s URL extension and stores it in the CommunityBasePath variable.</p>
              <p style="margin-bottom:0;">To let your
                customer community users use the complaint intake process on a self-service portal, the
                FSCComplaint/Intake OmniScript must include the SetAccountContext component.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e73 ">ComplaintManagementSelfService_SetAccountContext integration procedure</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e64 ">GetComplaintsWithCaseNumber</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e67 ">integration procedure action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e70 ">Retrieves the list of existing complaints associated with the Person Account.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e73 ">ComplaintManagement_GetComplaints integration procedure</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e64 ">PastComplaintsCount</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e67 ">Set values</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e70 ">Retrieves the number of past complaints associated with the Person Account.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e73 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e64 ">getCustomerInformation</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e67 ">Data Mapper extract action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e70 ">Retrieves the Person Account details.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e73 ">FSCComplaintManagementGetCustomerInformation data Mapper</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e64 ">PastComplaints</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e67 ">Step</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e70 ">Prompts the user to review existing complaints and presents a New Complaint button to
              register a new complaint.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e73 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e64 ">GetRelatedContacts</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e67 ">Data Mapper
              extract
              action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e70 ">Retrieves the list of related contacts associated with the person account.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e73 ">ComplaintManagement_GetRelatedContacts integration procedure</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e64 ">GetAllAvailableRoles</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e67 ">Data Mapper extract action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e70 ">Retrieves the list of available roles in your Salesforce org.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e73 ">FSCComplaintManagementGetReciprocalRoles</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e64 ">ComplainantIdentification</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e67 ">Step</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e70 ">Prompts the user to provide complainant details.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e73 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e64 ">ValidateTimeRange</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e67 ">Remote action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e70 ">Checks to see if the start and end times to contact the complainant is valid.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e73 ">ComplaintMgmtHelper class, validateTimeRange method</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e64 ">IsAuthorised</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e67 ">Set values</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e70 ">Checks to see if the complainant is authorized to raise a complaint.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e73 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e64 ">IsValidContactSelected</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e67 ">Set values</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e70 ">Checks to see if a valid account is selected or created when someone else is raising a
              complaint on a customer’s behalf.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e73 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e64 ">SetErrorForAuthorization</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e67 ">Set errors</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e70 ">Displays an error message if the complainant isn’t authorized.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e73 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e64 ">SetErrorForSelectedContact</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e67 ">Set errors</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e70 ">Displays an error message if the contact isn’t selected or created when submitting a
              complaint.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e73 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e64 ">SetErrorForTimeRange</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e67 ">Set errors</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e70 ">Displays an error if the start time to contact a complainant is after the end
              time.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e73 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e64 ">GetAllFinancialAccounts</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e67 ">Integration procedure action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e70 ">Retrieves all the financial accounts related to the customer.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e73 ">ComplaintManagement_GetFinancialAccounts</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e64 ">ComplaintDetails</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e67 ">Remote action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e70 ">Converts the uploaded documents in a format needed to be displayed in the
              summary.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e73 ">ComplaintMgmtHelper class, ConvertUploadedDocuments method</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e64 ">SetValuesForSummary</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e67 ">Set values</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e70 ">Sets the summary values to use.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e73 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e64 ">Summary</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e67 ">Step</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e70 ">Displays the complaint and complainant details, and presents a Submit button for the
              user to confirm the complaint.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e73 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e64 ">CallConnectApiFromApex</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e67 ">Remote action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e70 ">Creates a case record, a public complaint record, and case participant records for the
              submitted complaint.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e73 ">ComplaintMgmtHelper class, callCreateComplaintApi method </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e64 ">SetConnectApiResponse</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e67 ">Set values</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e70 ">Sets the variables for interpreting the Connect API response.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e73 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e64 ">SetCaseUrl</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e67 ">Set values</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e70 ">Sets the case URL for the submitted complaint.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e73 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e64 ">DeleteAssessmentIfError</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e67 ">Remote action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e70 ">Deletes the assessment record when the Connect API call is unsuccessful.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e73 ">AssessmentHelperFunction class, deleteAssessmentResponses method</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e64 ">Confirmation</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e67 ">Step</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e70 ">Displays complaint status and presents a case URL for the user if the complaint was
              submitted.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d260107e73 ">None</td>

          </tr>
        </tbody>
      </table>