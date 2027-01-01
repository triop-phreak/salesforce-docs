---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f55402868b036c8a131f35e1ae75ffcb440c4a4fe28bca90b41fd5c23db09d51
title: Set Up Vehicle and Asset Lending for Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_finance_lending_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aee2e4c5e1c6d9a437ef020fd84de9d1aa45f534afd6ea841cb3eb183a2f9269
description: Set up and configure features for Vehicle and Asset Lending for a captive finance or a banking organization. Set up product catalogs, pricing procedures, disclosures and consent, stage management, compliant data sharing, qualification rules, and document intake. Set up additional features that support vehicle loans and leases, right from intake to decisioning. Help underwriters, financial managers, customers, agents, and dealers manage and track applications and proposals. The vehicle lending processes are built on top of the Digital Lending platform that supports the end-to-end lending lifecycle across all retail loan products and channels in a unified lending platform.
products:
  - Automotive
release: "264"
---
# Set Up Vehicle and Asset Lending for Automotive Cloud

Set up and configure features for Vehicle and Asset Lending for a captive finance or a banking organization. Set up product catalogs, pricing procedures, disclosures and consent, stage management, compliant data sharing, qualification rules, and document intake. Set up additional features that support vehicle loans and leases, right from intake to decisioning. Help underwriters, financial managers, customers, agents, and dealers manage and track applications and proposals. The vehicle lending processes are built on top of the Digital Lending platform that supports the end-to-end lending lifecycle across all retail loan products and channels in a unified lending platform.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_tip.png)

Tip Check out this feature in Salesforce Go! Find a guided setup experience, explore more content, discover related features, and monitor feature usage. See [Discover and Set Up Features With Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.setup_salesforce_go.htm&type=5&language=en_US).

You can extend the capabilities of Vehicle and Asset Lending beyond the instructions provided here in Automotive Cloud. Make sure you review the [available resources](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_overview.htm&type=5&language=en_US) for Digital Lending before you implement additional configurations and capabilities for your company as per your requirements.

- **[Permissions and Features for Vehicle and Asset Lending](https://help.salesforce.com/s/articleView?id=ind.auto_finance_setup_lending_perms_and_features_parent.htm&release=264.0.0&type=5)**  
    Get started with Vehicle and Asset Lending by enabling the necessary features and understanding the billable usage. Assign the required user permissions to ensure users can access and use the features effectively. Provide the best experience for underwriters, agents, applicants, and dealers by configuring the picklist values for relevant fields on all related objects before using the features.
- **[Catalogs and Products for Vehicle and Asset Lending](https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setupset_up_products_and_pricing.htm&release=264.0.0&type=5)**  
    Loans and leases offered as financing options for vehicles or for assets such as car batteries are modeled as products in Automotive Cloud. Set up catalogs, categories, products, and attributes to design your financial product portfolio.
- **[Pricing for Vehicle and Asset Lending](https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setupset_up_pricing.htm&release=264.0.0&type=5)**  
    Configure fees, interest rates, and repayment terms for loans and leases. Set up a pricing procedure to dynamically calculate the interest rate for estimated offers.
- **[Disclosures and Consents for Vehicle and Asset Lending](https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setupset_up_disclosures_and_consents.htm&release=264.0.0&type=5)**  
    When customers and agents apply for a vehicle loan or lease, they consent to the disclosures related to governmental or agency-based regulations and policies. Set up disclosure text and consent authorization forms for different types of lending processes in your company.
- **[Document Verification for Vehicle and Asset Lending](https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setupset_up_document_verification.htm&release=264.0.0&type=5)**  
    Allow customers and agents to upload documents such as proof of address, income, employment, and photographs during the application intake process. Underwriters and dealers can review the uploaded documents for applicant identity verification, due dilgence, and a faster approval process.
- **[Stage Management for Vehicle and Asset Lending](https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setupset_up_stage_management.htm&release=264.0.0&type=5)**  
    Create a transition plan for each stage of the vehicle and asset lending application process. Set up stage management to restrict the values of the Stage field on an Application Form Product so that only defined transitions are permitted, and customizable actions can be completed after each transition. After each transition, Compliant Data Sharing participant records are created and updated to manage the visibility levels for different users throughout the application process.
- **[Set Up Rehashing for Vehicle and Asset Lending](https://help.salesforce.com/s/articleView?id=ind.auto_finance_rehash_setup_parent.htm&release=264.0.0&type=5)**  
    Help dealers, agents, and customers efficiently rehash loan or lease proposals for Vehicle and Asset Lending. Set up the product configurator, Omnistudio components, and other features for a seamless rehashing process. Set up a pricing procedure to dynamically calculate the rehashed financial terms for a loan or lease and come up with better offers. Set up Criteria-Based Search and Filter to change the vehicle selected in a proposal.
- **[Set Up Funding Workbench](https://help.salesforce.com/s/articleView?id=ind.auto_finance_funding_workbench_setup.htm&release=264.0.0&type=5)**  
    Set up components for enabling and accessing the capabilities of Funding Workbench.
- **[Configure the Review Offer Flow in Vehicle and Asset Lending](https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_clone_flow.htm&release=264.0.0&type=5)**  
    Create a flow from a predefined template that triggers an action item to share an offer for review with an application form product participant such as the customer, dealer, or underwriter. When an underwriter selects a proposal as final, they can use the screen flow embedded in the underwriter’s console to quickly assign an action item to a participant. The participant can be a dealer, another underwriter, or the customer who applied. The participant is notified by email when the proposal is shared by them and they can analyze it further and take a decision on the offer.
- **[Configure Countries and States for Vehicle and Asset Lending](https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_state_country_picklist_configuration.htm&release=264.0.0&type=5)**  
    Configure the picklist values for countries in the Omniscript-based guided intake flow to provide a customer's address for a loan or lease application.
- **[Make Dealers Available for Selection in Vehicle and Asset Lending](https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_dealer_setup.htm&release=264.0.0&type=5)**  
    When customers apply for vehicle loans or leases, or when agents apply on behalf of customers, they select a dealership that they prefer based on the dealership name, city, or postal code. Create dealers in your org to make them available for selection as preferred dealerships during the application intake process.
- **[Qualification Rules for Vehicle and Asset Lending](https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_qualification_rules.htm&release=264.0.0&type=5)**  
    Use Product Catalog Management, Context Service, and Business Rules Engine to create qualification rules that drive eligibility of products for applicants. You can create qualification rules to determine which financial products are displayed to applicants based on criteria such as age, region, service level agreements, or tier. You can ensure that applicants don't select conflicting products, or they select multiple products that are offered in combination.
- **[Know Your Customer for Vehicle and Asset Lending](https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setupset_up_know_your_customer.htm&release=264.0.0&type=5)**  
    Collect essential information about applicants when they apply for vehicle loans and leases. The financial team can validate the Know Your Customer (KYC) information provided by the applicants for risk assessment and identity verification. The underwriters can view the KYC information for applicants when they review the application in the Vehicle and Asset Lending Console app. A financial institution can use data from Identity and Verification service providers or Screening service providers to verify the details submitted during the application intake process.
- **[Set Up Experience Cloud for Vehicle and Asset Lending](https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setupset_up_experience_cloud.htm&release=264.0.0&type=5)**  
    Set up and customize the Experience Cloud site to enhance the experience for customer and partner users. Add dynamic navigation menu items so that users can directly find the financial products of their choice, and modify object permissions and sharing settings to restrict or extend access for dealers and applicants.
- **[Prevent Duplicate Applicant Records](https://help.salesforce.com/s/articleView?id=ind.auto_finance_rehash_duplicate_mgmt.htm&release=264.0.0&type=5)**  
    Maintain high data quality and improve customer experience in vehicle and asset lending by preventing duplicate applicant records. Leverage Duplicate Management and create matching and duplicate rules to ensure accurate customer data.
- **[Configure Omni-Channel Routing](https://help.salesforce.com/s/articleView?id=ind.auto_finance_set_up_omni_channel_routing.htm&release=264.0.0&type=5)**  
    Use Omni-Channel to route work items to queues, agents, and skills on supported channels for the Automotive objects. Efficiently manage your service reps and their workload by using different ways to route work for automotive lending services. Configure and assign presence statuses to profiles as required.
- **[AI-Powered Document Validation](https://help.salesforce.com/s/articleView?id=ind.auto_finance_set_up_ai_assisted_doc_validation.htm&release=264.0.0&type=5)**  
    Use generative AI to verify that user-submitted documents match your Salesforce records. Validate KYC documents against data in Salesforce records for Automotive loans and leases. This feature extracts data from uploaded files and highlights discrepancies to help you maintain data standards and speed up compliance workflows.