---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86d27b7d2b228fb9948a112190ed2c10b8c34dd75c1cbb397638753860392562
title: Context Passing Framework (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/support_context_passing_framework.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.support_context_passing_framework.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c70b60b43b37746428a7f29b24a0557ba4704c6b6f540ec7141098d8f16b8c82
description: With the Context Passing Framework, Agentforce can track and leverage your journey across a site, providing a seamless, personalized experience.The Context Passing Framework is an independent feature that tracks user interactions, such as article page loads, search queries, topic clicks on Aura sites, or NDC clicks on LWR sites. It provides seamless context to Agentforce Service Agents (ASA) for context-aware responses in Enhanced Chat and Quick Chat sessions.
products:
  - Experiences
release: "264"
---
# Context Passing Framework (Beta)

With the Context Passing Framework, Agentforce can track and leverage your journey across a site, providing a seamless, personalized experience.The Context Passing Framework is an independent feature that tracks user interactions, such as article page loads, search queries, topic clicks on Aura sites, or NDC clicks on LWR sites. It provides seamless context to Agentforce Service Agents (ASA) for context-aware responses in Enhanced Chat and Quick Chat sessions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Aura and LWR Experience Cloud Sites</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Chat with the Einstein for Service, Einstein Platform, Community, Community Plus, or Agentforce Service Agent add-on</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">additional add-on licenses</a></td></tr></tbody></table>

The Context Passing Framework is a foundational feature that sets up your site for advanced service capabilities. It tracks customer site activity data, such as:

- Article page loads
- Search queries
- Topic clicks (on Aura sites)
- NDC clicks (on LWR sites)

The Context Passing Framework securely passes this journey data as context directly to your Agentforce Service agent when you start a chat session.This context provides Agentforce Service agents with your recent site history, resulting in context-aware responses and a better experience in Enhanced Chat and Quick Chat sessions.

- **[Configure the Context Passing Framework for Agentforce](https://help.salesforce.com/s/articleView?id=experience.support_context_passing_framework_config.htm&release=264.0.0&type=5)**  
    Implement required components, including the User Interaction Context component and an Omni-Channel flow, to track critical user journey data. This framework maps pre-chat variables from your Experience Cloud site and securely delivers the context to your Agentforce Service agent.