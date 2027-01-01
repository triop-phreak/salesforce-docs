---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a807bd0cae0392b0696201003f82d86e56da5b07e6edcf19c2b892eb9162811f
title: Configure Integrated Care Management Using AI Skills
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_configure_integrated_care_management_with_ai_skills.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_configure_integrated_care_management_with_ai_skills.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bdfcb8068cebcbe51bbba6cca43f442a2db178dad306dbb6542e20fbfd1a5528
description: Use these steps to set up Integrated Care Management with a supported AI coding assistant and Salesforce CLI. Review each summary, and confirm permission-set assignments and significant settings before the assistant continues.
products:
  - Health
release: "264"
---
# Configure Integrated Care Management Using AI Skills

Use these steps to set up Integrated Care Management with a supported AI coding assistant and Salesforce CLI. Review each summary, and confirm permission-set assignments and significant settings before the assistant continues.

For required editions, licenses, and permissions, refer to the Requirements section.

Complete Health Cloud Basic Setup, including Person Accounts and Contacts to Multiple Accounts. Confirm that Salesforce CLI is authenticated to the target org and that your supported AI coding assistant is connected to the Headless 360 MCP server.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note This workflow doesn’t enable Person Accounts or Contacts to Multiple Accounts. Enabling Person Accounts is permanent and can’t be reversed. If either setting is off, the skill reports the gap and stops.

1. Validate the Org
    
    Ask the assistant to set up Integrated Care Management in the connected org, or to validate the prerequisites without making changes. For example, enter “Set up Integrated Care Management in my connected org” or “Check whether my connected org is ready for Integrated Care Management.”
    
    Let the assistant check these items:
    
    - The edition is Enterprise Edition or Unlimited Edition.
    - Health Cloud or Life Sciences Cloud is licensed.
    - Health Cloud Basic Setup is complete.
    - Person Accounts and Contacts to Multiple Accounts are enabled.
    - Permission set licenses for Action Plans, Care Plans, Discovery Framework, and assessments are present.
    - Einstein, Context Service, Agentforce, Milliman Care Guidelines, and Experience Cloud add-ons are present or reported as unavailable.
    
    Resolve failed checks before you continue. Missing Agentforce, Milliman, or Experience Cloud licenses don’t block core care management. Confirm the setup plan before the assistant assigns permissions or changes settings.
2. Assign Permission Sets
    
    Review the permission sets the assistant proposes for core care management and, when the licenses are present, for AI-powered features. Confirm the target users before any assignment.
    
    The assistant can propose permission sets for Action Plans, Care Plans, Health Cloud, Discovery Framework, Assessment Envelope, Context Service Runtime, Prompt Template Manager, Prompt Template User, Unmetered User Based AI, generative AI assessment features, and Experience Cloud access. It assigns only the sets that you approve.
    
    Don’t assign administrative permission sets, such as Context Service Admin, to standard users.
3. Turn On Discovery Framework
    
    Let the assistant turn on Discovery Framework and these related settings on the Discovery Framework General Settings page:
    
    - Enhanced Questions
    - Import or Export
    - Sample Templates
    - Save Assessments as Draft
    - Save Actions for Internal Assessments
    - Enhanced Save Responses
    
    Agentforce Question Generation remains a Setup step. After Einstein generative AI is on, turn on Agentforce Question Generation on the Discovery Framework General Settings page. Version-Aware Historical View for Internal Assessments is turned on after Integrated Care Management, because that setting depends on care management.
4. Turn On Integrated Care Management Settings
    
    Let the assistant turn on these settings, in order, on the Integrated Care Management Settings page:
    
    1. Enhanced Care Plans
    2. Integrated Care Management, including automatic sharing for goal assignment records
    3. Automatic Sharing for Care Task Records
    4. Care Gap Detection
    5. Milliman Care Guidelines, when you plan to connect that integration
    
    Enhanced Care Plans is turned on first because it provisions the Integrated Care Management console that later settings depend on.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note Turning on Care Gap Detection doesn’t surface care gaps by itself. Configure Clinical Measures for your clinical protocols after this setup if you want care gaps to appear. Turning on Milliman Care Guidelines only reveals the Milliman options in Setup. Connecting the integration is a separate, licensed step.
5. Add Account Record Page Components
    
    Let the assistant add a Care Plan, Care Gap, and Assessments tab to the account Lightning record page, and add the Patient Card on the left panel. The Assessments tab includes Assessments, Assessment Finder, and To-Do Assessments.
    
    The assistant activates the page as the org-default desktop account record page. Open a person account to confirm that the tab and components appear. An empty org with no person account records doesn’t show the tab.
6. Configure Optional Capabilities
    
    These capabilities run as part of a full setup when the required licenses are present. Ask for a specific capability if you want to set up only that part.
    
    - **AI assessment recommendations:** The assistant turns on Suggested Assessments, Unified Search Experience for Assessments, and Generative AI Suggested Assessments. On the Discovery Framework General Settings page, select the shipped suggested-assessment prompt template. On the Suggested Assessment Reason object, add Einstein Generative AI as a Suggestion Source Type picklist value. Save Create Assessment Metadata Library Document as a new flow named ICM Create Assessment Metadata Library Document, set the run frequency, and activate the flow.
    - **Milliman Care Guidelines:** The assistant creates the named and external credential structure, creates and activates the integration definition, and connects the Assessment component. In Named Credentials, enter the Milliman endpoint URL, Client ID, and hash key. Don’t paste those values into the chat. On the Integrated Care Management Settings page, select the permission set for Sync MCG Assessment Data, save, and run the first sync.
    - **Suggested assessment responses:** The assistant turns on Suggested Responses for Internal Assessments and, when Milliman assessments are in use, Suggested Responses for MCG Assessments. Select the suggested-response integration procedure on the Discovery Framework General Settings page.
    - **External assessments:** The assistant creates an Experience Cloud site from the Customer Account Portal template, builds an Assessments page, places the External User Assessments component, and publishes the site. In Digital Experiences Settings, turn on Digital Experiences if it isn’t already on. In Assessment Settings, turn on External User Assessments, set envelope expiry to 30 days or fewer, and select the active send-assessment-email flow. Both of those settings can be one-way changes. Confirm which profiles and permission sets to add as site members.
    - **Assessment summaries:** The assistant turns on Generative AI Assessment Summary and assigns the permission set after you confirm the target user. On the Discovery Framework General Settings page, select the shipped summary prompt template. After setup, the Summarize action appears for a completed assessment.
7. Verify the Setup
    
    Review the summary and confirm that it reports:
    
    - Prerequisite and license validation results, including any optional licenses that weren’t present
    - Assigned permission sets that you confirmed
    - Discovery Framework and core Integrated Care Management settings turned on
    - Assessments tab added to the account record page, with the Assessment component and Care Plan Visualizer
    - Results for each licensed optional capability that ran, or a named license gap for each capability that didn’t
    - Guided Setup steps that remain for you to complete
    
    Open a person account and confirm that the Assessments tab, Assessment Finder, and care plan components appear. Complete any remaining guided Setup steps before care coordinators start using assessments and care plans.