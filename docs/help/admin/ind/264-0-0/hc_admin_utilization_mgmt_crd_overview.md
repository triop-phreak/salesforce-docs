---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 208b5ea37fa6dfefd59e8eb538973511109f3622622d1107a071b337f9a9a5d0
title: Coverage Requirement Discovery for Payers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_utilization_mgmt_crd_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_crd_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8daabd5a120313c59614eaf36951209a238daf5fc245eef65de164b57a78a65a
description: Support your users with automated workflows for managing coverage requirement discovery requests. Utilization Management processes incoming requests for coverage requirement discovery and returns responses using FHIR-aligned Clinical Decision Support (CDS) hooks such as the appointment-book, order-select, order-sign, order-dispatch, encounter-start, and encounter-discharge hooks.
products:
  - Health
release: "264"
---
# Coverage Requirement Discovery for Payers

Support your users with automated workflows for managing coverage requirement discovery requests. Utilization Management processes incoming requests for coverage requirement discovery and returns responses using FHIR-aligned Clinical Decision Support (CDS) hooks such as the appointment-book, order-select, order-sign, order-dispatch, encounter-start, and encounter-discharge hooks.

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

Approving pre-authorization requests is often a time-consuming and complicated process, requiring multiple back-and-forths between payer and provider organizations. Coverage Requirement Discovery (CRD) helps in reducing the number of pre-authorization requests that payers receive by checking if members need pre-authorization in the first place. By submitting a coverage requirement discovery request for a member, a provider is asking a payer to:

- Validate the member
- Validate the member’s coverage
- Assess the need for pre-authorization for the requested service
- Check the required documentation

## Coverage Requirement Discovery Using Clinical Decision Support

Payer organizations can use Clinical Decision Support (CDS) hooks to enable real-time access to member information, coverage details, and prior authorization requirements to providers, directly from their Electronic Health Records (EHR) system. The automation of coverage requirement discovery reduces time spent on administrative tasks, improves the chances of coverage approval, and helps in reducing human errors.

When a provider makes an API call to your CDS server, Clinical Decision Support fetches the list of services that you provide. This list is called Discovery Services. Each clinical decision support service is represented by an integration procedure with the type as HlsClinicalDecisionSupport.

If the requested service is in the list of supported services that you’ve defined, Clinical Decision Support invokes the corresponding integration procedure. For example, let’s say a member, Charles Green, needs hypertension medication. His provider, Bloomington Healthcare, sends a coverage requirement discovery request to check if pre-authorization is required and if this specific medication is covered under his plan.

When your CDS server receives this request, Clinical Decision Support identifies the requested service type as order echo and invokes the corresponding HlsClinicalDecisionSupportProcessOrderEcho integration procedure. Then, it validates if the request has all the required information. Finally, it uses Omnistudio components, Expression Sets, and Decision Matrices to evaluate whether Charles is eligible to be covered under his current health plan for the medication.

The integration procedure sends a response to the provider in the form of cards and system actions. This response includes information such as whether Charles is covered for the service under his plan, if he needs pre-authorization, additional documentation required, and more.

To learn more about the integration of clinical decision support hooks with EHR systems, see [EMR Workflow Integration Using Clinical Decision Supports Hooks](https://developer.salesforce.com/docs/industries/health/guide/integrations.html#emr-workflow-integration-using-clinical-decision-support-hooks).

- **[Get to Know the Coverage Requirement Discovery Data Model](https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_cds_data_model.htm&release=264.0.0&type=5)**  
    Coverage Requirement Discovery for Utilization Management uses a FHIR aligned-data model to store records in Health Cloud.
- **[Get to Know the Omnistudio Components Related to Coverage Requirement Discovery](https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_cds_omnistudio_components.htm&release=264.0.0&type=5)**  
    When you receive a CRD request, Health Cloud uses pre-built Omnistudio components to process the request, verify the member and coverage information, and send a response. These components power a smooth and swift request management and response workflow.
- **[Prepare to Use Coverage Requirement Discovery for Utilization Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_prepare_to_use_cds.htm&release=264.0.0&type=5)**  
    To start using Coverage Requirement Discovery for Utilization Management, enable the feature in Setup and assign the required permissions.
- **[Set Up Data to Use Coverage Requirement Discovery](https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_set_up_data_cds.htm&release=264.0.0&type=5)**  
    To process and manage incoming coverage requirement discovery requests from providers, you need to ensure that your org has the required data.
- **[Set Up FHIR-Aligned Picklist Values](https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_set_up_fhir_aligned_picklist_values.htm&release=264.0.0&type=5)**  
    Clinical Decision Support for Coverage Requirement Discovery processes member and coverage data in alignment with FHIR standards. Configure the picklist values for fields in the Service Information Request, Service Information Response, Service Information Response Coverage, and Service Information Response Resource URL following FHIR specifications.
- **[Configure Page Layouts for Coverage Requirement Discovery Related Objects](https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_configure_page_layouts_cds_objects.htm&release=264.0.0&type=5)**  
    Configure page layouts for the Service Information Request, Service Information Response, and Service Information Response Coverage objects. Help your users easily access the data they need by placing related lists and fields in the right places.
- **[Configure Workflow to Determine Coverage Information Extensions](https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_configure_coverage_info_workflow.htm&release=264.0.0&type=5)**  
    Use a decision matrix and expression set to automate the process of determining coverage information extensions for a coverage requirement discovery request.
- **[Configure Integration Procedures for Clinical Decision Support Services](https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_configure_integration_procedure.htm&release=264.0.0&type=5)**  
    To implement automated workflows for managing different types of clinical decision support (CDS) services, clone and configure the prebuilt integration procedures for each CDS hook.