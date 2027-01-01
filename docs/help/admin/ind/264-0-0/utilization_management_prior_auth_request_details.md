---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c61cfc3fef149c4ad652d7189b8cd7f0535056cae99adcf17ad1f145304494a
title: Add Care Request Details to the Authorization Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/utilization_management_prior_auth_request_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.utilization_management_prior_auth_request_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dff3b9980d8ab9826bd8735b484d6c2bcfd78a0bf1ab444afd0fde8e0742512b
description: Authorizations require that you add details about the requested service. The details you enter depend on whether the care request is new or existing, and inpatient or outpatient.
products:
  - Health
release: "264"
---
# Add Care Request Details to the Authorization Request

Authorizations require that you add details about the requested service. The details you enter depend on whether the care request is new or existing, and inpatient or outpatient.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d208233e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d208233e66 ">To add care request details:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d208233e66 ">Health Cloud Utilization Management, OmniStudio User, and RuleEngine Runtime
              permission sets</td>

          </tr>
        </tbody>
      </table>

1. From App Launcher, go to the Utilization Management for Payers app, and do the following:
    1. Select an authorization request type.
    2. Run an eligibility check for your care request or link a concurrent review to an existing request, depending on your request type.
2. On the Add Request Details window, specify whether the request is an initial request or extension request.
3. For Initial Requests for inpatient procedures:
    1. Select the date that you received the care request.
    2. Select the type of admission, for example, emergency or elective.
    3. Select the level of service rendered.
    4. Enter the scheduled admission date for the patient.
    5. Enter the requested length of stay for the patient.
    6. Select the level of care requested for the patient.
    7. Select the type of facility bed for the patient.
4. For Initial Requests for outpatient procedures:
    1. Select the date that you received the care request.
    2. Select the level of service rendered.
    3. Select the service date.
5. For Extension Requests for inpatient procedures:
    1. Select the level of service rendered.
    2. Enter the date that the payer received the extension request.
    3. Enter the ID of the previous care request in the Previous Authorization Request ID field.
6. For Extension Requests for outpatient procedures:
    1. Select the date that you received the care request.
    2. Select the level of service rendered.
    3. Enter the ID of the previous care request in the Previous Authorization Request ID field.
7. For Concurrent Review Requests linked to an existing inpatient request:
    1. Select the level of service rendered.
    2. Enter the scheduled admission date for the patient.
    3. Enter the requested length of stay for the patient.
    4. Select the level of care requested for the patient.
    5. Select the type of facility bed for the patient.
8. For Concurrent Review Requests linked to an existing outpatient request:
    1. Select the level of service rendered.
    2. Select the service date.
9. Under Code Details, view and add the details of the diagnosis and service codes.
    1. Search for a diagnosis code and click **Add**.
    2. Enter the start date and end date for each service code.
    3. To provide more information about the service code, add a modifier code.
    4. Enter a value for quantity and quantity type. For example, 2 visits.
    5. For concurrent review requests linked to an existing request, select the service codes to carry over from the linked request. You can’t add or update service codes.
10. Click **Next** to go to the next screen in the Authorization process.