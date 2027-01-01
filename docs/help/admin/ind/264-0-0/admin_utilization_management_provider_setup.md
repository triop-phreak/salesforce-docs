---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 516b40947113fa9b9836d7897b169fcf825ded65a048ac9ed0e061ebfc100cb9
title: Authorization Request Process Setup for Providers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_utilization_management_provider_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_utilization_management_provider_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f65da6a912a2d30431ac862fc76b70202ce0df6586607b716e5db0d22c81f6e2
description: Help your provider users to easily create and submit authorization requests using FHIR-aligned, industry-specific APIs, along with a predefined suite of Integration Procedures and Omnistudio Data Mappers. These components retrieve member information, service requests, and other details required to create an authorization request record and submit the request to the payer.
products:
  - Health
release: "264"
---
# Authorization Request Process Setup for Providers

Help your provider users to easily create and submit authorization requests using FHIR-aligned, industry-specific APIs, along with a predefined suite of Integration Procedures and Omnistudio Data Mappers. These components retrieve member information, service requests, and other details required to create an authorization request record and submit the request to the payer.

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

Before you proceed with this setup, complete [Set Up Permissions and Data for Utilization Management](https://help.salesforce.com/s/articleView?id=ind.admin_utilization_management_prereq.htm&release=264.0.0&type=5 "To use Utilization Management, complete these prerequisites.").

- **[Authorization Request Process Flow in a Provider’s Office](https://help.salesforce.com/s/articleView?id=ind.admin_utilization_management_provider_flow.htm&release=264.0.0&type=5)**  
    Utilization Management’s solution for providers gathers necessary clinical information from the Electronic Health Record (EHR) system and establishes a connection with the clearing house or payer system. With this seamless integration, provider users can efficiently create and submit authorization requests and deliver timely care to patients.
- **[Omnistudio Components for the Provider Authorization Request Process](https://help.salesforce.com/s/articleView?id=ind.admin_utilization_management_provider_os_components.htm&release=264.0.0&type=5)**  
    Utilization Management provides a set of predefined Omnistudio Integration Procedures and Omnistudio Data Mappers to retrieve member information from the provider’s Electronic Health Record (EHR) system and to submit the authorization request to the payer’s system.
- **[Built-In MuleSoft Integration to Manage Authorization Requests](https://help.salesforce.com/s/articleView?id=ind.admin_utilization_management_provider_integration.htm&release=264.0.0&type=5)**  
    Integrate Health Cloud with external Electronic Health Record (EHR) and payer systems by using FHIR Da Vinci Health Record Exchange aligned, industry-specific APIs, and integration applications deployed on MuleSoft. With this Industry Integration Solution, you experience an accelerated end-to-end authorization process.
- **[Set Up Integration Definitions for Apex Classes](https://help.salesforce.com/s/articleView?id=ind.admin_utlization_management_integration_definition.htm&release=264.0.0&type=5)**  
    Use integration definitions to quickly set up integrations with different external endpoints using a low-code interface. Create integration definitions for Apex classes used to integrate providers with EHR and payer systems. The integration procedures of the provider process call these integration definitions instead of directly pointing to the Apex classes.
- **[Define Provider Statuses for Authorization Requests](https://help.salesforce.com/s/articleView?id=ind.admin_utlization_management_provider_status.htm&release=264.0.0&type=5)**  
    Track the real-time status of each authorization request from submission to approval to make timely, informed decisions on the patient's care. To help your users efficiently use Utilization Management’s workflows, define the required case statuses.
- **[Configure Priorities for Authorization Requests](https://help.salesforce.com/s/articleView?id=ind.admin_utlization_management_provider_set_priority.htm&release=264.0.0&type=5)**  
    Authorization requests can have multiple priorities depending on, for example, a patient’s health condition diagnosis or the services requested by the provider. For the end-to-end authorization request process to work effectively, set up the required priorities.
- **[Configure the Partial Request Outcome for Authorization Requests](https://help.salesforce.com/s/articleView?id=ind.admin_utlization_management_provider_set_outcome.htm&release=264.0.0&type=5)**  
    The outcomes of authorization requests vary depending on factors such as the patient’s member plans or the payer’s clinical review guidelines. To help your authorization coordinators successfully manage the authorization request process, define a request outcome named Partial. The other required outcomes, Queued, Error, and Complete, are available by default.
- **[Configure Action Buttons for Submitting and Inquiring about Authorization Requests](https://help.salesforce.com/s/articleView?id=ind.admin_utlization_management_provider_action_buttons.htm&release=264.0.0&type=5)**  
    Help your provider users to launch Omniscripts and handle authorization request submissions and inquiries in an efficient manner by adding Flexcard-based action buttons to pages.