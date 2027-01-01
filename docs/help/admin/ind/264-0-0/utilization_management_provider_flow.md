---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f9ed260f88037b58206294e551ff0f12f8971259f1b03789f844b02975c1dcf
title: Authorization Request Process Flow in a Provider’s Office
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/utilization_management_provider_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.utilization_management_provider_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51240cdd2226ecffe274861ba5deefd0e696b21fa87f6e31c3fbb5bfd078d20a
description: Utilization Management’s solution for providers gathers necessary clinical information from the Electronic Health Record (EHR) system and establishes a connection with the clearing house or payer system. With this seamless integration, provider users can efficiently create and submit authorization requests and deliver timely care to patients.
products:
  - Health
release: "264"
---
# Authorization Request Process Flow in a Provider’s Office

Utilization Management’s solution for providers gathers necessary clinical information from the Electronic Health Record (EHR) system and establishes a connection with the clearing house or payer system. With this seamless integration, provider users can efficiently create and submit authorization requests and deliver timely care to patients.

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

When a patient books an appointment or visits a provider, the patient’s diagnosis and service information are updated in the EHR. Before the provider can proceed with the treatment for the patient, an authorization request must be raised to the payer. The authorization coordinator on staff at the provider’s office is responsible for handling the end-to-end authorization process of the patient’s services. On receiving an approval for the requested services from the payer, the provider can proceed with care delivery.

Let’s see how authorization coordinators manage requests:

1. View and retrieve patient information, clinical data (diagnosis and service), requesting and servicing provider details, and more from the EHR system.
2. Check the need of authorization for the requested services or diagnosis from the payer.
3. Create and submit authorization requests, with necessary details and documents, to the payer based on the defined requirements.
4. Follow up on the status of the submitted request.
5. Provide additional information to the payer to enable prompt decision making.
6. Receive the determination in a timely manner so that patient care is delivered as planned.
7. After the request is approved, submit approval reference details to the payer for processing claim submissions. If the request is denied, raise an appeal request with the payer for reconsideration or request for a peer-to-peer meeting.