---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21f18c378fa7813b68ab9fe5f7ea0b480a997ca5daf5e9b9062e7b5b10a4af84
title: Flow for Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_automation_tools_for_health_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_automation_tools_for_health_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 457684ab266442141739b91d95c7399ebe5c2be43a5d0680b883d7879181eb4b
description: Flow for Health Cloud expands the existing Salesforce Flow suite with additional features built for complex industry workflows. In addition to Flow and MuleSoft, Flow for Health Cloud includes Omnistudio, Business Rules Engine, Document Generation and Intelligent Form Reader, and Data Processing Engine. Flow for Health Cloud consists of a unique portfolio of automation solutions, all built around your customer.
products:
  - Health
release: "264"
---
# Flow for Health Cloud

Flow for Health Cloud expands the existing Salesforce Flow suite with additional features built for complex industry workflows. In addition to Flow and MuleSoft, Flow for Health Cloud includes Omnistudio, Business Rules Engine, Document Generation and Intelligent Form Reader, and Data Processing Engine. Flow for Health Cloud consists of a unique portfolio of automation solutions, all built around your customer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

Flow for Health Cloud is included with Health Cloud. Document Generation is available with an add-on license.

Business Rules Engine

Business Rules Engine helps you simplify the process of determining eligibility or qualification and automate complex decision-making. Use Decision Tables to define workflow actions for customer use cases based on a collection of rules.

For more information, see [Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.business_rules_engine.htm&type=5&language=en_US)

Data Processing Engine

Data Processing Engine helps you transform data that's available in your Salesforce org and write back the transformation results as new or updated records.

For more information, see [Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.dpe_intro.htm&type=5&language=en_US)

Document Generation

With Document Generation, you can generate documents, such as contracts, proposals, and service agreements, using Omniscripts.

For more information, see [Document Generation in Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_create_documents_with_document_generation.htm&release=264.0.0&type=5 "With Document Generation, you can generate intake forms, contracts, reports, non-disclosure agreements, and more.").

Flow Builder and Flow Orchestration

Flow Builder provides declarative process automation for every Salesforce app, experience, and portal with point-and-click automation. Flow Orchestration lets you create multi-step processes that interact with multiple users.

For more information, see [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)

Intelligent Form Reader

Intelligent Form Reader uses optical character recognition to automatically extract data from documents into Salesforce using Amazon Textract.

For more information, see [Intelligent Form Reader](https://help.salesforce.com/s/articleView?id=ind.form_reader.htm&type=5&language=en_US)

MuleSoft Composer and Robotic Process Automation (RPA)

MuleSoft Composer helps you use pre-built connectors to integrate information stored in different systems. MuleSoft RPA combines robotics and automation to automate repetitive manual tasks.

For more information, see [Mulesoft Composer](https://help.salesforce.com/s/articleView?id=sf.ms_composer_overview.htm&language=en_US)

Omnistudio

Omnistudio provides a suite of services, components, and data model objects that combine to create Industry Cloud applications. Use Omniscripts and Flexcards to create dynamic customer interactions without code. Omnistudio Data Mappers and Integration Tools, combined with Omniscripts and Flexcards, make it easy to pull and blend data from Salesforce and external systems, run calculations against the data, and surface it in context.

For more information, see [Omnistudio](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&type=5&language=en_US).

## Examples of Features that Use Flow for Health Cloud

Here are some Health Cloud features that use one or more Flow for Health Cloud solutions.

Utilization Management

Utilization Management uses Omniscripts, Integration Procedures, Data Mappers, and Business Rules engine to provide a smooth, guided user interaction that empowers your users to easily handle the complex prior authorization process. For more information, see [Manage Rules for Automating Prior Authorization Request Workflows](https://help.salesforce.com/s/articleView?id=ind.admin_utilization_management_manage_rules.htm&release=264.0.0&type=5 "Use Business Rules Engine components and features to speed up and streamline approval processes, simplify complex lookups, and automate business decisions in your authorization request workflows.").

Advanced Patient Card

The Advanced Patient Card provides a consolidated view of a patient and their clinical records using a configurable Omnistudio Flexcard. The user can create new records directly from the card. For more information, see [Use the Advanced Patient Card](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_patient_card.htm&release=264.0.0&type=5 "The Advanced Patient Card uses Flexcards from Omnistudio to deliver greater flexibility and ease of use. To show the card on patient accounts, add the HealthCloudPtCardPatientCard Flexcard component to your Account Layout page.").

Provider Search

Provider Search uses the Data Processing Engine to transform provider data into a format that users can search. Additionally, it provides the capability to run a data sync in production on demand. For more information, see [Configure Provider Search to Help People Find Providers](https://help.salesforce.com/s/articleView?id=ind.admin_provider_search_setup.htm&release=264.0.0&type=5 "To set up Provider Search, first ensure your data is ready. Then you can give users access to the right fields and enable the necessary features in Setup. After that you can configure your users’ search experience.").

Assessments

Assessments use Omniscripts to create health screenings and gather patient intake information, Document Generation to generate Assessment Summaries, and Data Mappers to integrate data from previously-supplied question responses in either the Discovery Framework data model or the Health Cloud data model. For more information, see [Provide Assessments to Analyze a Patient’s Health](https://help.salesforce.com/s/articleView?id=ind.provide_assessments_to_analyze_patient_s_health.htm&release=264.0.0&type=5 "Health Cloud Assessments use the power of Discovery Framework and Omnistudio to build more complex questionnaire paths. You can complete assessments in two different formats. A healthcare professional administers assessments such as screeners or questionnaires over the phone or in person. Send an email notification to a patient with a link to access assessments as a guest user on an Experience Cloud site.").