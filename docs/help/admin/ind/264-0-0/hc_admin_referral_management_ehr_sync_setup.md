---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a80c18d5e988e3a56e3fcce680a2f8e9145671c558fe148f688b0a49df933626
title: Set Up Salesforce Referral Writeback to an External EHR System
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_ehr_sync_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_ehr_sync_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c4e6829221d08a66e97d1ff5737e8eaff5c3bf55f6eed4115a138c3ce984b84
description: Configure the Synchronize Referral Data with External EHR Systems flow to send accepted Clinical Service Requests to an external EHR.
products:
  - Health
release: "264"
---
# Set Up Salesforce Referral Writeback to an External EHR System

Configure the Synchronize Referral Data with External EHR Systems flow to send accepted Clinical Service Requests to an external EHR.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d128602e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128602e68 ">To manage picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128602e68 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128602e68 ">To create and manage external and named credentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128602e68 ">Manage Named Credentials or Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128602e68 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128602e68 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

Before you begin, get the external EHR system's FHIR R4 base URL and authentication requirements. The EHR system must support FHIR R4 ServiceRequest resources and the POST and PUT methods. Coordinate with your network administrator to allow outbound access to the EHR endpoint.

## Create Picklist Values

1. From Setup, go to Object Manager.
2. Find and select **Clinical Service Request**, then select **Fields & Relationships**.
3. Add picklist values for these fields:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:50%">
                <col style="width:50%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d128602e167">Field</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d128602e170">Picklist Values</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d128602e167 ">Status</td>

                  <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d128602e170 ">
                    <p>Accepted</p>
                    <p style="margin-bottom:0;">Manual Required</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d128602e167 ">Status Reason</td>

                  <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d128602e170 ">Writeback Failed</td>

                </tr>
                <tr class="">
                  <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d128602e167 ">Source Code</td>

                  <td data-label="Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d128602e170 ">EHR</td>

                </tr>
              </tbody>
            </table>
4. Save your work.

## Create an External Credential and Named Credential for the EHR

Named Credentials and External Credentials secure and manage the connection details, base URL, and authentication protocol for the external EHR system.

1. From Setup, find and select **Named Credentials**.
2. Click the **External Credentials** tab, and then click **New**.
3. Define the external credential properties:
    
    - **Label:** `EHR FHIR External Credential`
    - **Name:** `EHR_FHIR_External_Credential`
    - **Authentication Protocol:** Select the protocol required by your EHR system (such as `OAuth 2.0` or `No Authentication`).
4. Save your work.
5. Select the **Named Credentials** tab, and then click **New**.
6. Define the named credential properties:
    
    - **Label:** `EHR FHIR Server`
    - **Name:** `EHR_FHIR_Server`
    - **URL:** Enter the FHIR R4 base URL of your EHR system (for example, `https://fhir.epic.com/interconnect-fhir-oauth/api/FHIR/R4`.
    - **External Credential:** Select the external credential you created (`EHR FHIR External Credential`).
    - **Allowed Namespaces:** Enter `healthcloud` to authorize the flow to access this credential.
7. Save your work.

## Create External Service Actions

To define how the flow interacts with the external EHR endpoints, create external service. Configure a POST action for creating new referrals and a PUT action for updating existing referrals.

1. Create the POST Callout.
    1. From Setup, find and select **Flows**.
    2. Open the Synchronize Referral Data with External EHR Systems flow and add an **Action** element anywhere on the canvas.
    3. On the Action search panel, select **Create HTTP Callout**.
    4. Enter the action's details:
        
        - **Name:** A name of your choosing
        - **Named Credential:** Select the named credential you created in Create an External Credential and Named Credential for the EHR.
    5. Set the invocable action properties:
        
        - **Label:** `postCallInvocableAction`
        - **Method:** `POST`
        - **Description:** Creates a new FHIR ServiceRequest resource in the external EHR system.
    6. Set the URL Path:
        
        - **URL Path:** `/ServiceRequest`
    7. Select **Next**.
    8. Set data structure. In the Sample JSON Request section, paste this sample JSON, click **Review**, and then click **Next**.
        
        ```
        {
          "resourceType": "ServiceRequest",
          "id": "SR-12345",
          "status": "active",
          "intent": "order",
          "authoredOn": "2026-06-03T10:30:00Z",
          "subject": {
            "reference": "Patient/123"
          },
          "requester": {
            "reference": "Practitioner/456"
          }
        }
        ```
    9. Set the example response. Select **Use Example Response**, and then select **Next**. Paste the same sample JSON block, and then click **Review**.
    10. Save your work.
2. Create the PUT Callout.
    1. From Setup, find and select **Flows**.
    2. Open the Synchronize Referral Data with External EHR Systems flow and add an **Action** element anywhere on the canvas.
    3. On the Action search panel, select **Create HTTP Callout**.
    4. Enter the action's details:
        
        - **Name:** A name of your choosing
        - **Named Credential:** Select the named credential you created in Create an External Credential and Named Credential for the EHR.
    5. Set the invocable action properties:
        
        - **Label:** `putCallInvocableAction`
        - **Method:** `PUT`
        - **Description:** Updates an existing FHIR ServiceRequest resource in the external EHR system.
    6. Set the URL Path with a path variable:
        
        - **URL Path:** `/ServiceRequest/{id}`
    7. Configure the path variable parameter:
        
        - **Key:** `id`
        - **Data Type:** `String`
        - **Description:** The FHIR resource ID of the existing ServiceRequest in the external EHR.
    8. Select **Next**.
    9. Set data structure. In the Sample JSON Request section, paste this sample JSON, click **Review**, and then click **Next**.
        
        ```
        {
          "resourceType": "ServiceRequest",
          "id": "SR-12345",
          "status": "Accepted",
          "intent": "order",
          "authoredOn": "2026-06-03T10:30:00Z",
          "subject": {
            "reference": "Patient/123"
          },
          "requester": {
            "reference": "Practitioner/456"
          }
        }
        ```
    10. Set the example response. Select **Use Example Response**, and then select **Next**. Paste the same sample JSON block, and then click **Review**.
    11. Save your work.
3. Exit the flow without saving as a new flow.
4. From Setup, find and select **External Services**.
5. Verify that the post and put external services you created are listed.

## Map and Configure the Synchronize Referral Data with External EHR Systems Flow Variables

To pass data between Salesforce and the external EHR, map the Clinical Service Request fields to the Apex-defined request variables generated by your HTTP Callouts.

1. From Setup, find and select **Flows**.
2. Open the Synchronize Referral Data with External EHR Systems flow.
3. Verify Flow Variables. Make sure that these variables are configured in the Synchronize Referral Data with External EHR Systems flow:
    
      
    | Variable Name | Data Type / Apex Class | Purpose |
    | --- | --- | --- |
    | `postCallRequest` | `ExternalService__postCallout_postCallInvocableAction_IN_body` | Stores the payload for POST requests. |
    | `putCallRequest` | `ExternalService__putCallOut_putCallInvocableAction_IN_body` | Stores the payload for PUT requests. |
    | `clinicalServiceRequestID` | `String` (Input) | Receives the ID of the triggering CSR record. |
4. In the **Set Field Values for Post Call Request Variable** assignment element, map Salesforce fields to the FHIR POST schema:
    
      
    | Assignment Target | Operator | Source Value |
    | --- | --- | --- |
    | `postCallRequest.resourceType` | Assign | Constant: `ServiceRequest` |
    | `postCallRequest.id` | Assign | `{!GetClinicalServiceRequest.SourceSystemIdentifier}` |
    | `postCallRequest.status` | Assign | `{!GetClinicalServiceRequest.Status}` |
    | `postCallRequest.intent` | Assign | `{!GetClinicalServiceRequest.Type}` |
    | `postCallRequest.authoredOn` | Assign | `{!GetClinicalServiceRequest.StartDate}` |
    | `postCallRequest.subject.reference` | Assign | `{!GetClinicalServiceRequest.Patient.SourceSystemIdentifier}` |
    | `postCallRequest.requester.reference` | Assign | `{!GetClinicalServiceRequest.RequesterId}` |
5. In the **Set Field Values for Put Call Request Variable** assignment element, map Salesforce fields to the FHIR PUT schema. All fields must be included to prevent the EHR from overwriting them with blank values:
    
      
    | Assignment Target | Operator | Source Value |
    | --- | --- | --- |
    | `putCallRequest.resourceType` | Assign | Constant: `ServiceRequest` |
    | `putCallRequest.id` | Assign | `{!GetClinicalServiceRequest.SourceSystemIdentifier}` |
    | `putCallRequest.status` | Assign | Constant: `Accepted` |
    | `putCallRequest.intent` | Assign | `{!GetClinicalServiceRequest.Type}` |
    | `putCallRequest.authoredOn` | Assign | `{!GetClinicalServiceRequest.StartDate}` |
    | `putCallRequest.subject.reference` | Assign | `{!GetClinicalServiceRequest.Patient.SourceSystemIdentifier}` |
    | `putCallRequest.requester.reference` | Assign | `{!GetClinicalServiceRequest.RequesterId}` |
6. Map the Decision and Action Elements.
    1. Configure the **Decision Element ("Is Source Channel EHR?")**:
        
        - Route to the **PUT** assignment path if `{!GetClinicalServiceRequest.SourceChannel}` equals `EHR`.
        - Route to the **POST** assignment path for all other cases.
        - Stop execution if `GetClinicalServiceRequest` is blank or null.
    2. Configure the **Action Elements**:
        
        - For **Create Referral (POST)**, set the `body` parameter to `{!postCallRequest}`.
        - For **Update Referral (PUT)**, set the `body` parameter to `{!putCallRequest}` and the `id` parameter to `{!GetClinicalServiceRequest.SourceSystemIdentifier}`.
        - For both actions, draw a **Fault Connector** to the **Update Clinical Service Request Status** element.
    3. Configure the **Error Handling Element ("Update Clinical Service Request Status")**:
        
        - Filter CSR records by `Id` equals `{!clinicalServiceRequestID}`.
        - Update `Status` to `Manual Required`.
        - Update `StatusReason` to `Writeback Failed`.
7. Activate the flow.