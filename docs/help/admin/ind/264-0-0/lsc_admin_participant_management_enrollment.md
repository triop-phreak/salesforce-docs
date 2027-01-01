---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9f5df92145a5fcb081a8cae42a407ffd515a84d446a685898f9f1a16c90ad11
title: Participant Enrollment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_enrollment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_enrollment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74bf81f856d98a6e8878ed3e79ae8971875df47f216c8d3ed424e4d137368681
description: Participant Enrollment features help your clinical trial managers, coordinators, and participants to prepare, send, and view consent forms. It includes consent management and randomization features that can be combined to create a participant enrollment journey using Salesforce orchestration capabilities.
products:
  - Life Sciences
release: "264"
---
# Participant Enrollment

Participant Enrollment features help your clinical trial managers, coordinators, and participants to prepare, send, and view consent forms. It includes consent management and randomization features that can be combined to create a participant enrollment journey using Salesforce orchestration capabilities.

Use flows and invocable actions to set up consents and randomization processes. These features streamline the enrollment workflow, which digitizes the enrollment processes.

- **[Enable Custom Sharing](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_enable_participant_management_custom_sharing.htm&release=264.0.0&type=5)**  
    Give your users with access view and manage electronic consent forms. Users with a Customer Community Plus license can share Authorization Form Texts and Data Use Purpose records with Accounts, Contracts, and Users specified in the Information Authorization Request record.
- **[Clone and Activate a Flow for E-Consents](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_enable_clone_consent_flow.htm&release=264.0.0&type=5)**  
    Participant Management provides flows that you can use to digitize your consent management process. Clone and manage the flows so that your users can manage consent forms from an object page.
- **[Set Up Flows to Prepare Participant Consent Forms](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_create_screen_flow_subflow.htm&release=264.0.0&type=5)**  
    The electronic consent feature enables participants in clinical trials to provide their consent digitally. With this screen flow, you can help your users prepare the consent forms.
- **[Set Up Flows to View Consent Forms](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_create_screen_flow_econsents.htm&release=264.0.0&type=5)**  
    Create a screen flow in Participant Management to enable access to the end users for viewing the consent forms. With this screen flow, your end users can access and digitally sign the consent forms, acknowledging their informed consent for clinical trials.
- **[Enable Research Study Randomization](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_enable_participant_management_research_study_randomization.htm&release=264.0.0&type=5)**  
    Give your users access to the randomization features. With randomization feature, participants enrolled for the clinical trials are randomly assigned (randomized) to different comparison groups.
- **[Using Block Generation](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_create_using_block_generation.htm&release=264.0.0&type=5)**  
    Block randomization involves creating research study randomization blocks. Each block consists of several research study randomization block slots, which are linked to specific research study comparison groups.
- **[Set Up Block Randomization](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_randomization_block_setup.htm&release=264.0.0&type=5)**  
    Help your users implement randomization by using a block algorithm type with the randomization level as central.
- **[Set Up Criteria-Based Block Randomization](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_randomization_block_noncentral_setup.htm&release=264.0.0&type=5)**  
    Help your users implement criteria-based randomization in clinical trials with flows and invocable actions. With the custom implementation, you can extend its capabilities further to randomly assign candidates to comparison groups.
- **[Set Up Research Study Randomization with Custom Implementation](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_randomization_custom_setup.htm&release=264.0.0&type=5)**  
    Help your users implement randomization by using a custom algorithm type.
- **[Using Randomization to Anonymize Participant Allocation](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_using_randomization.htm&release=264.0.0&type=5)**  
    Randomization involves allocating clinical trial participants into different comparison groups. The randomization API is available as an invocable action allowing it to be used through a flow or via a REST invocation.