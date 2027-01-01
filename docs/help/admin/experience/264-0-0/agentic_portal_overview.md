---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f42586790dee8515078231d6a19e7dd78629a8da65114986c3c7d070709f9bf3
title: Agentic Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/agentic_portal_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.agentic_portal_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02643d6e98b2a292e0c3c38110131854ebb5268d744febce8a5b3de9c6882be2
description: Build an Agentforce-powered Self-Service site with a guided wizard that sets up the site, agent, chat channel, and Self-Service components.
products:
  - Experiences
release: "264"
---
# Agentic Portal

Build an Agentforce-powered Self-Service site with a guided wizard that sets up the site, agent, chat channel, and Self-Service components.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Aura and LWR Experience Cloud Sites</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Chat with the Einstein for Service, Einstein Platform, Community, Community Plus, or Agentforce for Service add-on</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires additional add-on licenses.</td></tr></tbody></table>

![Set Up Agentic Portal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/set_up.png)

An Agentic Portal is an Experience Cloud site that combines an Agentforce Service Agent, grounded search, and Enhanced Chat, so customers can resolve questions without contacting support. Instead of configuring Experience Cloud, Agentforce, and Enhanced Chat separately, you launch one guided wizard from Salesforce Go. The wizard has two steps, Get Started and Review and Publish. When you publish, the wizard creates the records that the portal needs. After that, you can customize the site in Experience Cloud Builder.

![Suggestion Theme](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/suggestion_theme.png)

A Salesforce admin runs the wizard. Customers use the portal as guest users or as logged-in users, depending on the access you choose. Agentforce handles the conversation. A human rep joins only when the conversation is routed to one.

## Data Cloud and Personalization at a Glance

Personalization depends on Data Cloud. Without Data Cloud, personalized content doesn't appear.

- Portal headline: The headline is static text. Guest users always see it. When personalization and a Data Graph are on, logged-in users see a personalized greeting instead. If no personalization data is available, they see the static headline.
- Data Graph: The Data Graph supplies the customer fields that personalize the greeting.
- Greeting prompt template: The template shapes the personalized greeting.

For details, see [How Personalization Works in an Agentic Portal](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_personalization.htm&release=264.0.0&type=5 "Personalization changes what logged-in customers see and what the agent says, based on your Data Cloud data.").

## When to Use an Agentic Portal

Use an Agentic Portal when customers contact your support team for answers that already exist in Knowledge, and you want conversational Self-Service without a long implementation. A portal fits product help, account Self-Service, and account-aware FAQs. For transactional journeys with heavy custom logic, start from a blank Experience Cloud site instead.

## Example

A retail company wants customers to check return policies and order status without opening a case. The admin enables Data Cloud, Agent for Coworker, and Enterprise Knowledge, and then runs the wizard. The admin creates a new portal, adds the Greeting, Sidebar, and Suggestion Themes components, and picks a Data Graph and a greeting prompt template. After publishing, logged-in customers see a personalized greeting, and guests see the static headline.

After you publish, manage the portal's Agentforce Service Agent from the Agents tab in Agentforce Studio.

- **[How Agentic Portals Help Customers Self-Serve](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_help_customers.htm&release=264.0.0&type=5)**  
    Help customers find answers on their own with an Agentforce-powered portal that you set up through a guided wizard.
- **[Prerequisites and Licenses for Agentic Portal Setup](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_prereqs.htm&release=264.0.0&type=5)**  
    Before you run the wizard, confirm your edition, add-on licenses, org access permission, and the Setup features it depends on.
- **[Walk Through the Agentic Portal Setup Wizard](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_walk_through_wizard.htm&release=264.0.0&type=5)**  
    Move through each part of the wizard to set up the site, agent, and chat for your Agentic Portal in one place.
- **[Set Up an Agentic Portal with a Guided Wizard](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_wizard_setup.htm&release=264.0.0&type=5)**  
    Create an Agentic Portal so customers can resolve questions through a conversation with an Agentforce Service Agent instead of contacting support.
- **[Upgrade an Existing Portal to an Agentic Portal](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_upgrade.htm&release=264.0.0&type=5)**  
    Add the agentic experience to an Experience Cloud site, whether or not the site is already an Agentic Portal, so customers can resolve questions through a conversation.
- **[How Personalization Works in an Agentic Portal](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_personalization.htm&release=264.0.0&type=5)**  
    Personalization changes what logged-in customers see and what the agent says, based on your Data Cloud data.
- **[How Enhanced Chat Auto-Provisions with Your Agentic Portal](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_enhanced_chat.htm&release=264.0.0&type=5)**  
    When you publish, the wizard creates the Enhanced Chat records the portal needs, so you don't configure them separately.
- **[How the Live Preview Panel Works](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_live_preview.htm&release=264.0.0&type=5)**  
    The preview shows how your branding, components, and headline look as you configure the portal, so you can check the layout before you publish.
- **[Site Templates for Agentic Portal: Enhanced LWR and Aura](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_site_templates.htm&release=264.0.0&type=5)**  
    Compare the Enhanced LWR and Aura templates to choose the one that fits your Agentic Portal.
- **[Agentic Portal Component Reference](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_component_reference.htm&release=264.0.0&type=5)**  
    Learn about the components you can turn on in your Agentic Portal.
- **[Troubleshoot Agentic Portal Setup](https://help.salesforce.com/s/articleView?id=experience.agentic_portal_troubleshoot.htm&release=264.0.0&type=5)**  
    Resolve common issues that block the wizard or the deployed portal.