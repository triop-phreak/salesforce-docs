---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 879c8e5d34d41253f7790f97025623911406b819860995eadbccf842ac20c2f2
title: Set Up Financial Assistance Programs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_financial_assistance_program.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b78e6a4b67e9b2b3fef4e4cbe65b5704570477a5c10ca86e3e2be5259cc81c32
description: Financial Assistance Program streamlines the enrollment of patients, helping them manage out-of-pocket medical expenses. Patient service reps can identify suitable assistance programs based on specific criteria and apply on behalf of the enrollees. Reps can view the status of the application and the history of any financial assistance that was provided to the enrollee. If the application is rejected, the patient service rep can file an appeal. After the application is approved, another patient service rep can view the details of the benefit disbursement, such as the count and benefit of reimbursed Copay coupons.
products:
  - Life Sciences
release: "264"
---
# Set Up Financial Assistance Programs

Financial Assistance Program streamlines the enrollment of patients, helping them manage out-of-pocket medical expenses. Patient service reps can identify suitable assistance programs based on specific criteria and apply on behalf of the enrollees. Reps can view the status of the application and the history of any financial assistance that was provided to the enrollee. If the application is rejected, the patient service rep can file an appeal. After the application is approved, another patient service rep can view the details of the benefit disbursement, such as the count and benefit of reimbursed Copay coupons.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

By leveraging scalable orchestration and automating processes, companies can significantly reduce enrollment time, ensuring faster access to assistance for eligible patients. Financial assistance programs enhance patient enrollment and adherence, minimize dropouts, and improve access to care through streamlined patient service programs. By empowering your patient service rep to efficiently guide and enroll patients, companies can improve access to care and overall program and patient outcomes.

The enrollment of a patient in a financial assistance program includes these steps.

## Apply for a Financial Assistance Program

Your patient service reps can create an application to enroll a patient in a suitable assistance program. They can connect with patients, get their details, and submit the application on their behalf.

The application to enroll a patient in a suitable financial assistance program goes through multiple eligibility criteria. The program checks the patient eligibility by verifying their insurance type and benefits status. If the patient is eligible, then it calculates and assigns benefits, and finally disburses the benefits. If the application doesn't meet all the defined criteria, then it gets rejected. You can easily configure the eligibility criteria based on your business needs.

## File an Appeal

For the rejected applications, patient service reps can file an appeal. Typically, the reps fix the issues because of which the application got rejected and submits an appeal. If all the issues were fixed, then the appeal can be approved or even rejected by another patient service rep. You can configure an appeal assignment by defining your rules according to your business requirements.

Salesforce provides the ability for your admins and service reps to define the limit to file an appeal against one application. Your admin can define the timeout for an appeal. By default, an appeal is timed out if there’s no action taken on it within 30 days after it's filed.

- **[Financial Assistance Program Data Model and Permissions](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_data_model.htm&release=264.0.0&type=5)**  
    Financial Assistance Program uses a data model that supports interoperability. Enable you patient services representative to apply for a financial assistance application and file an appeal on behalf of a care program enrollee by assign appropriate level of access to the relevant objects.
- **[Permission Sets for Financial Assistance Program Users](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_assign_permission_set.htm&release=264.0.0&type=5)**  
    To get started with Financial Assistance Program, assign the appropriate permission sets to your users.
- **[Set Up the Business Rules Engine for Financial Assistance Programs](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_set_up_bre.htm&release=264.0.0&type=5)**  
    Set up the Business Rules Engine (BRE) to create complex lookups and calculations in Financial Assistance Programs. Before setting up BRE, provide the BRE Rule Engine Runtime permissions to your users. The BRE configurations include creating lookup tables and expression sets for financial assistance program eligibility and financial assistance program recommendation.
- **[Set up Assessment for Financial Assistance Program](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_set_up_assessment.htm&release=264.0.0&type=5)**  
    To enable Assessments, you must install Omnistudio, enable Discovery Framework, and update the Omnistudio settings.
- **[Configure Care Limit Type](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_care_limit_type.htm&release=264.0.0&type=5)**  
    To determine the financial assistance that's available to a care program enrollee, define care limit types such as copay, co-insurance, and total out-of-pocket expenses. If you have configured Benefits Verification on your org, the copay care limit type is created already.
- **[Update Page Layout Configurations for Financial Assistance Program](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_update_page_layout.htm&release=264.0.0&type=5)**  
    Certain fields on the objects that are required for using Financial Assistance Program aren’t available on the objects, by default. You must edit the objects and add them to the object.
- **[Customize Picklist Values for Financial Assistance Program Fields](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_picklist_fields.htm&release=264.0.0&type=5)**  
    To make it easier for patient services representatives to choose the appropriate options, customize the picklist values for fields in Financial Assistance Program objects.
- **[Data Management for Financial Assistance Program](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_manage_data.htm&release=264.0.0&type=5)**  
    To help your users get the most out of Financial Assistance Programs, configure your org with the necessary data.
- **[Refresh the Financial Assistance Program Decision Tables](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_update_decision_tables.htm&release=264.0.0&type=5)**  
    Refresh the decision tables to include the changes that you made to the Program and Program Recommendation Rules objects. You must refresh the decision tables each time after you update these objects.
- **[Financial Assistance Program Flows](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_set_up_flows.htm&release=264.0.0&type=5)**  
    Enable your patient service reps to apply for financial assistance programs on behalf of enrollees by using Salesforce flows. Understand how these flows work together, the key steps in enrollment for an assistance program, and the prerequisites before making any customizations.
- **[Update the Application Appeal Limit](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_customize_appeal_limit.htm&release=264.0.0&type=5)**  
    When an application is rejected, a patient service representative can file an appeal to address the issues that caused the initial rejection. When your reps file an appeal, they can use the rejection comments to resolve specific issues.
- **[Add Financial Assistance Program to the Care Program Enrollee Record Page](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_add_flexcard_to_care_program_enrollee_record_page.htm&release=264.0.0&type=5)**  
    Enable your patient services representatives to apply for a financial assistance program on behalf of a patient by adding the `FinancialAssistanceProgramContainer` FlexCard to the Care Program Enrollee record page.
- **[Create Sharing Rules for Financial Assistance Program](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_user_sharing_rules.htm&release=264.0.0&type=5)**  
    A user sharing rule is a special type of criteria-based sharing rule that you use to grant record access to the users. For each rule, you assign access permissions to a specific set of users.
- **[Edit the Organization-Wide Sharing Defaults for Financial Assistance Program](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_orgwide_sharing_edit.htm&release=264.0.0&type=5)**  
    Edit the organization-wide default sharing default settings on certain objects to provide access to a set of users.
- **[Edit Field-Level Security Settings for User Profiles in Financial Assistance Program](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_field-level-security_edit.htm&release=264.0.0&type=5)**  
    Edit the field-level security settings for the Applicant and the Application Form objects to provide edit access to certain user profiles.
- **[Create and Activate a Service Process Definition](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_service_process.htm&release=264.0.0&type=5)**  
    Create a service process definition in the Service Process Studio and activate it so that when a patient service rep files an appeal, the case record gets linked with the relevant application form ID.
- **[Use Financial Assistance Program](https://help.salesforce.com/s/articleView?id=ind.lsc_financial_assistance_program.htm&release=264.0.0&type=5)**  
    Financial Assistance Program streamlines the process of enrolling a patient in an assistance program. It reduces the turnaround time to onboard patients and gather their insurance details, and ensures seamless access to healthcare by enrolling them in a suitable assistance program.