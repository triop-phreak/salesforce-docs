---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75d0c3752091b85697434a0c444ff1012954776ff8cb298b79fad308131776a2
title: Applicant and Grantee Support Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_grantseeker_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_grantseeker_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6225599c93f47625dfdcc50f49659357a3fed4487b4af93ddd1a46ff9c72360e
description: Use the Applicant and Grantee Support Agent to give grantseekers instant, AI-powered answers to their questions directly on your Grantmaking Experience Cloud site.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Applicant and Grantee Support Agent

Use the Applicant and Grantee Support Agent to give grantseekers instant, AI-powered answers to their questions directly on your Grantmaking Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

The Applicant and Grantee Support Agent answers grantseeker questions about eligibility requirements, application guidelines, and grant terms through a chat window on your Grantmaking site. Set it up one time, and your team spends less time fielding repetitive inquiries.

## How the Applicant and Grantee Support Agent Works

The Applicant and Grantee Support Agent retrieves answers from two content sources that you configure and maintain:

- **Document libraries**: PDF files you upload to an Agentforce Data Library, such as grant guidelines, compliance standards, and program briefs.
- **Knowledge articles**: Published Salesforce Knowledge articles organized under a grants-specific data category.

When a grantseeker asks a question in the chat window, the agent searches both sources and returns a response grounded in your content. The agent deploys as an embedded chat widget on your Grantmaking Experience Cloud site by using Messaging for In-App and Web.

## User Types

The Grantmaking Experience Cloud site supports two types of users who interact with the Applicant and Grantee Support Agent:

- **Community users** hold a Customer Community Plus license and access the agent as external grantseekers through the Experience Cloud site. Community users are created when grantseekers self-register on your site.
- **Platform users** hold a Salesforce Platform license and access the agent as internal staff through the Experience Cloud site. Platform users are existing Salesforce users in your org.

Understanding these user types is important because they require different licenses, permission sets, and content access configurations throughout the setup process.

## Setting Up the Applicant and Grantee Support Agent

Setting up the Applicant and Grantee Support Agent involves configuring several Salesforce features in sequence. Before you begin, review the required licenses, permission sets, and org settings in [Applicant and Grantee Support Agent Requirements](https://help.salesforce.com/s/articleView?id=ind.grmk_grantseeker_agent_requirements.htm&release=264.0.0&type=5 "Review the licenses, permission sets, and org settings required before you set up the Applicant and Grantee Support Agent."). Then follow these steps:

- Create the agent from the Applicant and Grantee Support Agent template in Agentforce Studio.
- Add content for the agent to retrieve by setting up document and knowledge article libraries.
- Activate the agent.
- Assign the required permission sets to your agent user and site users.
- Configure the Grantmaking Experience Cloud site and embed the agent chat window.

- **[Applicant and Grantee Support Agent Requirements](https://help.salesforce.com/s/articleView?id=ind.grmk_grantseeker_agent_requirements.htm&release=264.0.0&type=5)**  
    Review the licenses, permission sets, and org settings required before you set up the Applicant and Grantee Support Agent.
- **[Turn On Org Settings for the Applicant and Grantee Support Agent](https://help.salesforce.com/s/articleView?id=ind.grmk_turn_on_org_settings_grantseeker_agent.htm&release=264.0.0&type=5)**  
    Enable Einstein, Agentforce, Grantmaking, Chatter, and Digital Experiences settings in Setup before you create the Applicant and Grantee Support Agent.
- **[Grantseeker Assistance Subagent and Actions](https://help.salesforce.com/s/articleView?id=ind.grmk_grantseeker_agent_topic_and_actions.htm&release=264.0.0&type=5)**  
    The Applicant and Grantseeker Support agent includes the Grantseeker Assistance subagent, related actions, and guardrail subagents. Use this information to help you deploy an agent that answers grantseeker questions directly on your Grantmaking Experience Cloud site.
- **[Set Up the Applicant and Grantee Support Agent](https://help.salesforce.com/s/articleView?id=ind.grmk_set_up_grantseeker_agent.htm&release=264.0.0&type=5)**  
    Create your own Applicant and Grantee Support Agent from the template and configure the agent user's permissions.
- **[Set Up Content for the Applicant and Grantee Support Agent](https://help.salesforce.com/s/articleView?id=ind.grmk_set_up_content_grantseeker_agent.htm&release=264.0.0&type=5)**  
    Add the content sources that the Applicant and Grantee Support Agent uses when answering grantseeker questions.
- **[Activate the Applicant and Grantee Support Agent](https://help.salesforce.com/s/articleView?id=ind.grmk_activate_grantseeker_agent.htm&release=264.0.0&type=5)**  
    Commit and activate the Applicant and Grantee Support Agent so it's ready to deploy to your Grantmaking Experience Cloud site.
- **[Configure Your Grant Site for the Applicant and Grantee Support Agent](https://help.salesforce.com/s/articleView?id=ind.grmk_configure_site_grantseeker_agent.htm&release=264.0.0&type=5)**  
    Register your Salesforce site domain, create the Grantmaking Experience Cloud site, and configure profile access and self-registration for grantseekers.
- **[Assign Applicant and Grantee Support Agent Permissions to Users](https://help.salesforce.com/s/articleView?id=ind.grmk_assign_grantseeker_agent_permissions.htm&release=264.0.0&type=5)**  
    Assign the required permission sets to the Community and Platform users who interact with the Applicant and Grantee Support Agent through your Grantmaking Experience Cloud site.
- **[Add the Applicant and Grantee Support Agent Chat Window to Your Site](https://help.salesforce.com/s/articleView?id=ind.grmk_add_grantseeker_agent_chat_window.htm&release=264.0.0&type=5)**  
    Configure Messaging for In-App and Web and deploy an embedded chat widget to your Grantmaking Experience Cloud site so grantseekers can interact with the support agent.