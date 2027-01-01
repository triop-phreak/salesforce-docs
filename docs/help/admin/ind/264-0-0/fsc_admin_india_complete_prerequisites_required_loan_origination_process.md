---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4ff2220430180eac16136421e1e1f1eb60d428b6dd59b8629f1d9ddf496e49e
title: Complete the Prerequisites for Loan Origination Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_complete_prerequisites_required_loan_origination_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_complete_prerequisites_required_loan_origination_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed8bd10934cc3fc1abbc60ea04c56c7d8d914df2210b4c40d0c8edd3caf92ee2
description: Complete the preliminary tasks for setting up Digital Lending—India so that your users can efficiently start with the loan origination process.
products:
  - Financial Services
release: "264"
---
# Complete the Prerequisites for Loan Origination Process

Complete the preliminary tasks for setting up Digital Lending—India so that your users can efficiently start with the loan origination process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. [Install or upgrade the Omnistudio package in your Salesforce org](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_release_summary_for_installation_and_upgrade.htm&type=5&language=en_US).
    
    Digital Lending—India uses Omnistudio components, such a Flexcards, Omniscripts, Omnistudio Data Mapper, and Integration Procedures throughout the loan origination process. Make sure that an Omnistudio managed package is installed in your Salesforce org to configure the Omnistudio components.
2. Configure the Omnistudio settings.
    
    Enable the Omnistudio Metadata API support setting and disable the managed package runtime setting in Salesforce. See [Enable OmniStudio Metadata API Support](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_omnistudio_metadata_api_support.htm&type=5&language=en_US) and [Disable the Managed Package Runtime Setting](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_standard_omnistudio_runtime.htm&type=5&language=en_US).
3. [Assign Omnistudio permissions to users](https://help.salesforce.com/s/articleView?id=xcloud.os_setup_omnistudio_user_permission_sets.htm&type=5&language=en_US).
    
    Configure users who must have access to the Omnistudio components associated with the loan origination process.
4. [Enable Know Your Customer](https://help.salesforce.com/s/articleView?id=ind.fsc_kyc_enable_kyc.htm&language=en_US).
    
    Give your users access to the Know Your Customer (KYC) data model so that they can easily perform the identity verification, risk assessment, and screening checks of the loan applicants. Use the KYC data model to store the information collected from an applicant during a KYC process. To verify the identity of the loan applicants or to perform various screening checks for the applicants, use the data from the Identity and Verification service providers.
5. [Turn on Discovery Framework](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_discovery_framework.htm&type=5&language=en_US).
    
    Give your users access to the Discovery Framework data model so that they can effectively collect and validate a loan applicant’s details. See [Discovery Framework and Assessments](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_setup_and_configure_discovery_framework.htm&type=5&language=en_US)
6. [Assign permissions to users](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_assign_digital_lending_india_permissions_to_users.htm&release=264.0.0&type=5 "Give your users access to the Digital Lending data model by cloning the Digital Lending permission set.").
    
    Throughout the loan origination process, your users need access to the objects in the Digital Lending data model.
7. [Enable Digital Lending—India](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_enable_digital_lending_india.htm&release=264.0.0&type=5 "Grant your users access to the essential resources required throughout the loan origination process. These resources include the data model and prebuilt templates tailored for Digital Lending—India.").
    
    Grant your users access to the essential resources required throughout the loan origination process. These resources include the data model and prebuilt templates tailored for Digital Lending—India.
8. [Deploy the Discovery Framework sample template for Digital Lending—India](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_activate_digital_lending_india_artifacts.htm&release=264.0.0&type=5 "Deploy the prebuilt templates for Digital Lending—India that add sample Omniscripts, Integration Procedures, Omnistudio Data Mappers, and assessment questions to your Salesforce instance.").
    
    Deploy the prebuilt templates for Digital Lending—India that add sample Omniscripts, Integration Procedures, Omnistudio Data Mappers, and assessment questions to your Salesforce instance.
9. [Enable person accounts](https://help.salesforce.com/s/articleView?id=sales.account_person_enable.htm&type=5&language=en_US).
    
    Person accounts store information about individual loan applicants by combining certain account and contact fields into one record.
10. [Set your organization-wide currency](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_default_currency.htm&release=264.0.0&type=5 "Set the default locale and currency locale for your organization. Multi-currency organizations don’t have a default currency. Instead, change your corporate currency or your personal currency.").
    
    Set the default currency for your organization.
11. [Assign your users the permission sets for the Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.bre_permission_sets.htm&type=5&language=en_US).
    
    These permission sets give your users the required access to run the expression sets and decision matrices that are associated with the loan origination process.
12. [Turn on Stage Management in your Salesforce instance](https://help.salesforce.com/s/articleView?id=ind.stage_management_enable_stage_management.htm&language=en_US).
    
    Use Stage Management to ensure a smooth and efficient loan origination process. There are multiple Salesforce objects involved in the loan origination business workflow. With Stage Management, you can define stages and the stage transition criteria that must be met for the business process to move from one stage to the other. You can also define the transition plans to be performed when the process transitions to this stage.
13. To automate the process of creating an application form from a lead, clone and activate the flow with the label Digital Lending India - Create Application Form from Lead. This flow initiates the loan origination process with the lead as the starting point, facilitating the onboarding of loan applicants. See [Flows to Automate Workflows in Digital Lending—India](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_flows_automate_workflows_digital_lending_india.htm&release=264.0.0&type=5 "When you enable Digital Lending—India, you get access to certain prebuilt flows that you can configure to automate the workflows in a loan origination process. Activate the record-triggered flows before you use them.").

- **[Assign Digital Lending—India Permissions to Users](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_assign_digital_lending_india_permissions_to_users.htm&release=264.0.0&type=5)**  
    Give your users access to the Digital Lending data model by cloning the Digital Lending permission set.
- **[Enable Digital Lending—India](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_enable_digital_lending_india.htm&release=264.0.0&type=5)**  
    Grant your users access to the essential resources required throughout the loan origination process. These resources include the data model and prebuilt templates tailored for Digital Lending—India.
- **[Deploy Discovery Framework Sample Template for Digital Lending—India](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_activate_digital_lending_india_artifacts.htm&release=264.0.0&type=5)**  
    Deploy the prebuilt templates for Digital Lending—India that add sample Omniscripts, Integration Procedures, Omnistudio Data Mappers, and assessment questions to your Salesforce instance.
- **[Set Organization-Wide Currency for Digital Lending—India](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_default_currency.htm&release=264.0.0&type=5)**  
    Set the default locale and currency locale for your organization. Multi-currency organizations don’t have a default currency. Instead, change your corporate currency or your personal currency.
- **[Flows to Automate Workflows in Digital Lending—India](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_flows_automate_workflows_digital_lending_india.htm&release=264.0.0&type=5)**  
    When you enable Digital Lending—India, you get access to certain prebuilt flows that you can configure to automate the workflows in a loan origination process. Activate the record-triggered flows before you use them.
- **[Add Picklist Values for Loan Origination](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_add_picklist_values_required_for_loan_origination.htm&release=264.0.0&type=5)**  
    Configure the required picklist values so that your users can collect and store the related data of loan application accurately.