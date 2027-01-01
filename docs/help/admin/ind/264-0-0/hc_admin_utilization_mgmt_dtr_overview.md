---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd1ea9bb40e0b078b2c6aa5cc2dfee20669ff8102b3310baf9258bc74c0a1efc
title: Documentation Templates and Rules for Payers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_utilization_mgmt_dtr_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_dtr_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01001f4613708e9ae1b9616060533eadab88847e5c612aa0db7af0cb94315408
description: Da Vinci Documentation Templates and Rules (DTR) is a framework under the HL7 FHIR standards that facilitates the exchange of documentation requirements between payers and providers. Utilization Management supports DTR for payers so that you can communicate your documentation requirements to providers in real time, directly to their EHR systems or SMART on FHIR apps. DTR enables the use of standardized templates and rules in the exchange of critical healthcare documentation, ensuring compliance and reducing administrative burden.
products:
  - Health
release: "264"
---
# Documentation Templates and Rules for Payers

Da Vinci Documentation Templates and Rules (DTR) is a framework under the HL7 FHIR standards that facilitates the exchange of documentation requirements between payers and providers. Utilization Management supports DTR for payers so that you can communicate your documentation requirements to providers in real time, directly to their EHR systems or SMART on FHIR apps. DTR enables the use of standardized templates and rules in the exchange of critical healthcare documentation, ensuring compliance and reducing administrative burden.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

In the healthcare industry, it’s crucial that accurate and up-to-date clinical information is readily available. As a payer organization handling prior authorization requests, you need documentation such as patient details, lab reports, doctor’s notes, treatment plans, and completed assessments to determine medical necessity for a specific service.

When providers can access your documentation requirements in a matter of seconds, you make sure that prior authorization requests are compliant with your requirements the first time. It also reduces delays in prior authorization reviews, saves costs, and ultimately improves patient outcomes.

## DTR for Utilization Management

Documentation Templates and Rules for Utilization Management uses Mulesoft, Omnistudio components, Business Rules Engine, and Discovery Framework to make your documentation requirements easily available to providers. When a provider sends a DTR request, Mulesoft processes the input and sends it to Health Cloud, triggering the Questionnaire API. To learn more about how this integration works, see [FHIR Questionnaire API for Health Cloud](https://developer.salesforce.com/docs/industries/health/guide/integrations.html#fhir-questionnaire-api-for-health-cloud).

The API invokes the HlsDocTemplatesAndRulesGetQuestionnaireIds integration procedure, which determines the questionnaires required for the specific request, based on the CPT code. Then, the questionnaires are sent to the provider as a response. The provider can automatically retrieve clinical data from their EHR system when they fill the questionnaires, or manually enter responses. Finally, the provider sends the completed questionnaire response back to the payer, along with the prior authorization request for a service.

With Documentation Templates and Rules for payers, you can:

- Validate the DTR request input and capture related metrics on the Service Information Request Detail object
- Identify the questionnaires required for a specific service to determine medical necessity
- Share the questionnaires with providers whose systems support the Questionnaire Package operation
- Author FHIR-aligned questionnaires to be sent to providers, using guided workflows in Discovery Framework Designer

- **[Get to Know the Data Model](https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_dtr_data_model.htm&release=264.0.0&type=5)**  
    Documentation Templates and Rules uses a FHIR-aligned data model to store records in Health Cloud. It also uses objects from the Coverage Requirement Discovery data model.
- **[Get to Know the Omnistudio Components Related to Documentation Templates and Rules](https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_dtr_omnistudio_components.htm&release=264.0.0&type=5)**  
    When you receive a documentation templates and rules (DTR) request, Health Cloud uses pre-built Omnistudio components to process the request, retrieve the required questionnaires, and send a response.
- **[Prepare to Use Documentation Templates and Rules](https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_prepare_to_use_dtr.htm&release=264.0.0&type=5)**  
    To use Documentation Templates and Rules for Utilization Management, enable the feature in Setup.
- **[Configure Picklist Values for Service Information Request Fields](https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_dtr_configure_picklist_values_service_info_req.htm&release=264.0.0&type=5)**  
    Configure the picklist values for the Context Type, Source Type, and Usage Type fields in the Service Information Request object. The context type indicates the source from which the DTR request was initiated, such as a Coverage Requirement Discovery request. The source type specifies the system that captured the DTR request. Finally, the usage type indicates whether the service information request is a CRD or DTR request.
- **[Configure Picklist Values for Service Information Request Detail Fields](https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_dtr_configure_picklist_values_service_info_req_detail.htm&release=264.0.0&type=5)**  
    Configure the picklist values for the Detail Type and Detail Type Code fields in the Service Information Request Detail object. The Detail Type field captures the type of detail that you add to the service information request such as an issue while processing a DTR request. The Detail Type Code captures the code of the added detail.
- **[Configure Picklist Value for Service Information Request Operation Field](https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_dtr_picklist_value_service_info_req_operation.htm&release=264.0.0&type=5)**  
    Configure the picklist value for the Operation Type field in the Service Information Request Operation object. The operation type indicates the type of system operation performed for a service information request, such as a questionnaire package operation for a DTR request.
- **[Configure Picklist Value for Service Information Request Operation Outcome Field](https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_picklist_value_service_info_req_operation_outcome.htm&release=264.0.0&type=5)**  
    Configure the picklist value for the Outcome Type field in the Service Information Request Operation Outcome object. The outcome type indicates the type of outcome of a service information request operation, such as when a questionnaire package operation for a DTR request fails.
- **[Set Up a Custom Object](https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_dtr_set_up_custom_object.htm&release=264.0.0&type=5)**  
    To represent plan types, code sets, and their associated questionnaires, create a custom object with fields that look up to Code Set and Omni Process, and a Plan Type text field.
- **[Author FHIR-Aligned Questionnaires](https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_author_fhir_aligned_questionnaires.htm&release=264.0.0&type=5)**  
    Author questionnaires that follow FHIR standards as part of Documentation Templates and Rules (DTR). When you select the FHIR-Aligned Questionnaire usage type in Discovery Framework Designer, the updated component displays a section where you can add additional details to the Omniscript such as purpose, performer type, and display type.