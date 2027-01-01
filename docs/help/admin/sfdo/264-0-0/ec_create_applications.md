---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 157fa3b2a564f96789be7c87b2088de59acc8a49b7ef37671cba26effb6c63dc
title: Create Applications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_applications.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_applications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8886b96d08932e25aa447cd42c9df48fa36f6c9d0ffb3d367d419a49a31033c
description: Use Omnistudio components and Education Cloud objects to create applications for your institution.
products:
  - Education
release: "264"
---
# Create Applications

Use Omnistudio components and Education Cloud objects to create applications for your institution.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

Creating an application involves setting up a series of interconnected objects in a specific order. Work through the topics in this section to configure these objects:

- **Action Plan Templates (APTs):** Define the structure of the application.
- **Render Methods:** Control how the application appears.
- **Stage Definitions:** Set up the workflow.
- **Program Term Application Timeline (PTAT) records:** Connect programs and timelines to the **New Application** window.

- **[Plan and Prepare Your Application](https://help.salesforce.com/s/articleView?id=sfdo.ec_plan_and_prepare_your_application.htm&release=264.0.0&type=5)**  
    Prepare to create, accept, and manage applications in your institution. Identify the application stages and the Omnistudio components that are used for each stage, and understand the process of creating applications.
- **[Set Up Your Application Stages](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_your_application_stages.htm&release=264.0.0&type=5)**  
    Create application stage definition records to represent the different stages of your application, and copy and use Education Cloud Omniscripts and Flexcards to collect and show applicant information.
- **[Set Up Application Campus Preferences](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_application_campus_preferences.htm&release=264.0.0&type=5)**  
    Configure the Omnistudio components that let applicants select and rank preferred campus locations during the application process.
- **[Build Your Application](https://help.salesforce.com/s/articleView?id=sfdo.ec_build_your_application.htm&release=264.0.0&type=5)**  
    Create Application Render Method records and Application Render Method Assignment records to build your application. Application render method records identify the Omniscript or Flexcard used to collect or show information. Application Render Method Assignment records link Application Render Methods with Application Stage Definitions.
- **[Translate Your Dynamic Application Data](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_translation.htm&release=264.0.0&type=5)**  
    Show applicants a dynamic application in their preferred language without maintaining a separate configuration for each language. Build one application and translate its picklist values, records, and OmniStudio forms.
- **[Create and Set Up an Action Plan Template for Applications](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_and_set_up_an_action_plan_template_for_applications.htm&release=264.0.0&type=5)**  
    Create an action plan template to represent your application, add each application stage definition record as tasks to your action plan template, and assign the template to a Program Term Application Timeline record.