---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 615b77221a3b7ea6ac5b84ef80ce5529400c92d9b17f4db5230c87609068e70a
title: Set Up Benefit Application Intake
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_set_up_benefit_application_using_discovery_framework.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_set_up_benefit_application_using_discovery_framework.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a20780aee6eab7943fcde9f26108be78d5ac256065f23ebf699b1c71f9de3790
description: Use Discovery Framework assessment questions and Omniscripts to capture information from constituents who apply for a benefit. Store assessment questions responses in Salesforce objects using Omnistudio Integration Procedures and Omnistudio Data Mappers. Capture effective start and end dates when you store income and expense data. Use Business Rules Engine to automate benefit eligibility determination.
products:
  - Public Sector
release: "264"
---
# Set Up Benefit Application Intake

Use Discovery Framework assessment questions and Omniscripts to capture information from constituents who apply for a benefit. Store assessment questions responses in Salesforce objects using Omnistudio Integration Procedures and Omnistudio Data Mappers. Capture effective start and end dates when you store income and expense data. Use Business Rules Engine to automate benefit eligibility determination.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Public Sector provides a benefit application intake process that helps you streamline how you receive benefit applications, store application data, and process the applications.

- Create benefit applications: Create applications using Discovery Framework and Omniscripts to capture constituent information in a standard format. Use Discovery Framework assessment questions to specify the information that you need from an applicant and store the provided information in assessment responses. Reuse common assessment questions across benefit applications.
- Store application data with effective dates: Store data from assessment responses to objects by using Integration Procedures and Data Mappers. Capture effective start and end dates for information such as income and expenses. When you reuse assessment questions in the benefit application, reuse the data-mapping components as well.
- Check eligibility and assign benefits: Let caseworkers launch an Omniscript guided flow from the individual application record page. Using the flow, caseworkers can easily check the benefit eligibility of the application they’re reviewing and assign benefits to eligible applicants.

Public Sector provides a Discovery Framework template to help you set up the benefit application intake. The template includes Discovery Framework assessment questions, Omniscripts, Integration Procedures, and Data Mappers. These components are designed for a sample Low Income Home Energy Assistance Program (LIHEAP). Customize them for your benefit programs.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_tip.png)

Tip You can also use the Apply for a Benefit Omniscript to set up benefit applications. However, we recommend that you use the Discovery Framework-based application intake flow. This intake flow is more robust and is tightly integrated with other benefit flows and the benefit assistance Experience Cloud template.

- **[Customize Benefit Application Assessment Questions](https://help.salesforce.com/s/articleView?id=ind.psc_customize_assessment_questions.htm&release=264.0.0&type=5)**  
    Create and edit assessment questions to capture constituent information for benefit programs in Public Sector.
- **[Customize the Benefit Applicant Assessment Omniscript Template](https://help.salesforce.com/s/articleView?id=ind.psc_customize_omniscript_template_for_benefit_application.htm&release=264.0.0&type=5)**  
    The benefit applicant assessment Omniscript template is designed for a U.S.-based Low Income Home Energy Assistance Program (LIHEAP) application. Customize the template to work for your benefit program applications.
- **[Activate the Benefit Application Integration Procedures](https://help.salesforce.com/s/articleView?id=ind.psc_activate_benefit_application_integration_procedures.htm&release=264.0.0&type=5)**  
    Activate the Discovery Framework Integration Procedures to save application data, modify returned applications, and process benefit applications.
- **[Create a Trigger to Screen Benefit Applications](https://help.salesforce.com/s/articleView?id=ind.psc_create_trigger_to_screen_benefit_application.htm&release=264.0.0&type=5)**  
    Create a trigger to call an Integration Procedure when an individual application record is created for a benefit applicant assessment application. The Integration Procedure performs basic screening on the application, such as checking whether the participants named in the application are U.S. citizens. If the application fails the screening, then the Integration Procedure denies the application. If the application passes, then the Integration Procedure queues it for caseworkers to review.
- **[Activate the Benefit Applicant Assessment Omniscripts](https://help.salesforce.com/s/articleView?id=ind.psc_activate_benefit_application_omniscript.htm&release=264.0.0&type=5)**  
    After you’ve customized the benefit applicant assessment Omniscript for your benefit program, activate it. Also activate the child Omniscripts that group assessment questions related to expenses and household details.

#### See Also

- [Automate Eligibility Determinations](https://help.salesforce.com/s/articleView?id=ind.psc_benefit_expression_set_decision_explainer.htm&release=264.0.0&type=5 "Use Business Rules Engine to determine benefit eligibility and the benefit amounts for qualified applicants. First, create a decision matrix that defines the income threshold based on the income and household size. Then build an expression set that uses the matrix to find benefit eligibility and calculate eligible benefit amounts. Use Decision Explainer to share the reasoning behind application decisions, eligibility determinations, and benefit amount calculations with constituents.")