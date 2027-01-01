---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 473684f8c30937ef2981397e1b481da45f3db88711ea89af6cf169c294e07c82
title: Set Up Referral Management for Financial Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_referral_management_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4b30d73e145fa719c9818c00487a6cc17c3e1960bdc4638dd70bd0ffc83946e
description: Set up Referral Management to give your organization a streamlined, intelligent referral experience. Enable org preferences to activate dynamic intake forms and automatic referral routing, create referral intake configurations to design guided, line-of-business-specific intake forms, and configure assignment rules to ensure every referral reaches the right specialist automatically.
products:
  - Financial Services
release: "264"
---
# Set Up Referral Management for Financial Services

Set up Referral Management to give your organization a streamlined, intelligent referral experience. Enable org preferences to activate dynamic intake forms and automatic referral routing, create referral intake configurations to design guided, line-of-business-specific intake forms, and configure assignment rules to ensure every referral reaches the right specialist automatically.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- **[Turn On Context Definitions](https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_enable_context_definitions.htm&release=264.0.0&type=5)**  
    Context definitions ensure efficient data access at every step of the process. A context definition defines the relationship between the nodes and the attributes within each node. Your users can use nodes and attributes to easily access the relevant data from the mapped data source. A referral intake configuration data is mapped to a context definition.
- **[Enable Know Your Customer](https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_enable_kyc.htm&release=264.0.0&type=5)**  
    To use Party Profile fields in your referral intake configuration, enable Know Your Customer in Setup. The Party Profile object appears for you to choose in a section only when this setting is turned on.
- **[Create and Activate a Referral Intake Configuration](https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_create_intake_configuration.htm&release=264.0.0&type=5)**  
    Create and activate a referral intake configuration to design a guided, multi-step, multi-section intake form that controls how referral information is collected from users. Define the steps, sections, fields, and conditional logic that shape the form experience, so that when a user creates a referral, the intake form is dynamically rendered based on your configuration.
- **[Turn On Dynamic Referral Creation Form](https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_dynamic_referral_creation_form.htm&release=264.0.0&type=5)**  
    Turn on the Dynamic Referral Creation Form setting to replace the New Referral default action behavior with a guided, dynamic intake form experience.
- **[Turn On Auto-Populate Referrer Details](https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_update_referrer_details.htm&release=264.0.0&type=5)**  
    Turn on the setting to populate referrer details automatically, such as name, email, and phone number, in referral intake forms. When turned off, referrer fields remain blank unless the user manually enters the details.
- **[Set Up Referral Assignment Rules](https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_setup_assignment_rules.htm&release=264.0.0&type=5)**  
    Automatically route incoming referrals to the right specialists to ensure timely follow-up. Select an assignment rule engine before you create rules.
- **[Set Up Referral Receiver Experience](https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_setup_display_layouts.htm&release=264.0.0&type=5)**  
    Set up the referral receiver experience so specialists see essential client details on the referral record page. Configure display layouts to consolidate key fields from Referral, Party Profile, and Account objects into an at-a-glance view of the relationship context. Turn on the org preference to include Lead as a conversion target, and map the fields of the Referral object to target records so that prospect details carry forward automatically upon conversion.
- **[Turn On Route Referrals Using Assignment Rules](https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_enable_assignment_rules.htm&release=264.0.0&type=5)**  
    Turn on the Route Referrals Using Assignment Rules setting to evaluate active assignment rules and automatically route submitted referrals to the right specialist. If this setting isn't turned on, referrals are assigned to the record owner by default.
- **[Considerations for Using Referral Management in Financial Services](https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_considerations.htm&release=264.0.0&type=5)**  
    Keep in mind these considerations and best practices for creating referral intake configurations, creating assignment rules, and enabling org settings to ensure a seamless referral creation and routing experience for your users.
- **[Configure a Meeting Playbook Definition to Include Create Referral Action](https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_configure_meeting_playbook.htm&release=264.0.0&type=5)**  
    Learn how to create a meeting playbook definition, and configure the Create Referral action. This action triggers a flow that automatically extracts insights from your meeting notes, and prompts your users to create a referral if the meeting notes indicate a cross-sell or referral opportunity.