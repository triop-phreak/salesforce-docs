---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a898b9b0cc9804a3600c978671536b9a083bec181e61ef976ac22a68ea30fcc
title: Work with the Sample App for Onboarding Applicants
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_work_with_the_sample_onboarding_app_for_financial_services_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_work_with_the_sample_onboarding_app_for_financial_services_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d99bdf7ee8262ac724590e6c5e19ba29aa9afda0c52be352f93628cac661796b
description: After you set up Salesforce for integrated onboarding, launch the sample onboarding app and initiate the onboarding process.
products:
  - Financial Services
release: "264"
---
# Work with the Sample App for Onboarding Applicants

After you set up Salesforce for integrated onboarding, launch the sample onboarding app and initiate the onboarding process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have the <span>Financial Services Cloud</span> enabled</td></tr></tbody></table>

When a lead is converted to an opportunity, the sample app starts the onboarding process. A record-triggered flow creates an application form record from the lead record and a flow orchestration instance related obj record. The flow orchestration instance related obj record stores information about the flow orchestration that’s running. When the application form record is created, your users can use the Flow Orchestration Work Guide component on the application form record page to complete the screen flow that’s assigned to them.

- **[Initiate the Onboarding Process](https://help.salesforce.com/s/articleView?id=ind.fsc_initiate_onboarding.htm&release=264.0.0&type=5)**  
    To initiate the onboarding process for applicants, launch the sample Onboarding app, create a lead record for an applicant, and then convert the lead to an opportunity.
- **[Add Product Details to the Application Form](https://help.salesforce.com/s/articleView?id=ind.fsc_add_product_details_to_the_application_form.htm&release=264.0.0&type=5)**  
    Use the Flow Orchestration Work Guide component on the application form record page to select a product for the applicant. By using the Work Guide component, you can add applicants, if necessary.
- **[Provide Applicant Details](https://help.salesforce.com/s/articleView?id=ind.fsc_provide_applicant_details.htm&release=264.0.0&type=5)**  
    To provide applicant details for Know Your Customer (KYC) verification, complete the assessment form that’s created for each applicant. The assessment form collects information such as primary information, address details, employment details, the services that the applicants are requesting, and more.
- **[Validate Identity Verification and Risk Screening Status](https://help.salesforce.com/s/articleView?id=ind.fsc_validate_identity_verification_and_risk_screening_status.htm&release=264.0.0&type=5)**  
    The Work Guide component on the applicant's party profile record page shows the status of the identity verification and AML screening.
- **[Validate Documents in Document Checklist Items](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_validate_documents_in_document_checklist_items.htm&release=264.0.0&type=5)**  
    Validate a document in a Document Checklist Item against data from the party profile and its child records. You can validate against multiple object records at a time.
- **[Validate the Risk Assessment Status](https://help.salesforce.com/s/articleView?id=ind.fsc_validate_the_risk_assessment_status.htm&release=264.0.0&type=5)**  
    When an applicant's KYC documents are approved, the Party Profile record's stage is updated to Risk Assessment.
- **[Review the Application Form Status](https://help.salesforce.com/s/articleView?id=ind.fsc_review_the_application_form_status.htm&release=264.0.0&type=5)**  
    When the stage of the party profile record is Completed, the applicant record that’s associated with the party profile record is set to Approved. When all the applicant records are approved, the application form record that’s associated with the applicant records is set to Approved.