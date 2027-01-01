---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 247128104dc9711b7195d5100c570cdc6113b24b13b666628ae5a669bc9f287f
title: Built-In MuleSoft Integration to Manage Authorization Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_utilization_management_provider_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_utilization_management_provider_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c9f8ee767cc5b1ac5814d18884c6326d04fce76e09f411970859ecb862b1a01
description: Integrate Health Cloud with external Electronic Health Record (EHR) and payer systems by using FHIR Da Vinci Health Record Exchange aligned, industry-specific APIs, and integration applications deployed on MuleSoft. With this Industry Integration Solution, you experience an accelerated end-to-end authorization process.
products:
  - Health
release: "264"
---
# Built-In MuleSoft Integration to Manage Authorization Requests

Integrate Health Cloud with external Electronic Health Record (EHR) and payer systems by using FHIR Da Vinci Health Record Exchange aligned, industry-specific APIs, and integration applications deployed on MuleSoft. With this Industry Integration Solution, you experience an accelerated end-to-end authorization process.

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
    </table>

Set up and use Integrations to implement digital workflows and create seamless user experiences. Health Cloud’s comprehensive solution gives you:

- Predefined integration procedures, Omnistudio Data Mappers, and Apex classes that help you retrieve member information from EHR and submit authorization requests to payers.
- Pre-built integration applications, built using the FHIR standards, that enable Health Cloud to interact with external EHR and payer systems. These out-of-the-box integration applications help providers by reducing the time and cost to go live. These apps are available to users who have the MuleSoft add-on product called MuleSoft Direct for Health Cloud.
    - Prior Authorization EMR Retrieval API helps provider systems to automatically retrieve all the relevant datasets from the EMR to prepare a Da Vinci (an HL7 FHIR accelerator) aligned prior authorization request.
    - Prior Authorization Claim Submission API helps provider systems to send a Da Vinci (an HL7 FHIR accelerator) aligned prior authorization request to a clearing house or a payer endpoint. It handles the submission of the request and inquiry about the request status.Use the EHR connector MuleSoft Direct for Health Cloud to directly pull patient and clinical information, greatly simplifying the information gathering process. MuleSoft Direct for Health Cloud allows providers to easily pull patient and clinical information to quickly create authorization requests. Then, providers can submit the request electronically in a Da Vinci FHIR API format where it can be sent to the payer’s FHIR endpoint via Mule Connector.

#### See Also

- [_Salesforce Developer Guide_: Industry Integrations](https://developer.salesforce.com/docs/industries/health/guide/integrations.html)