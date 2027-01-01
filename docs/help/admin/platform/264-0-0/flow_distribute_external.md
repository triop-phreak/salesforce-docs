---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 023acd74ac7cffdb14d0308132dfc5b5cf1bad3df1f30fd7b2a94108b6e5fc25
title: Distribute Flows to Users Outside Your Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_distribute_external.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_distribute_external.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a8f8978ac936e4adab9466a1429eed386d138e01ec4af05615e9d7fa73425be
description: Let external users run your flow by adding the flow to an Experience Builder site, an external app or page, or an Embedded Service deployment. For finer control over how your flow behaves in external contexts, use a custom Aura component or Visualforce page. Flows in custom Aura components use Lightning runtime, and flows in Visualforce pages use Classic runtime.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Distribute Flows to Users Outside Your Org

Let external users run your flow by adding the flow to an Experience Builder site, an external app or page, or an Embedded Service deployment. For finer control over how your flow behaves in external contexts, use a custom Aura component or Visualforce page. Flows in custom Aura components use Lightning runtime, and flows in Visualforce pages use Classic runtime.

For example, set up a self-service tool for your site to help visitors generate custom sales quotes.

- **[Add a Screen Flow to a Public Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_external_experience_guest_user.htm&release=264.0.0&type=5)**  
    Create an Experience Cloud site that's available to everyone and add a flow component to a page in the site and select an active screen flow. You can link to the flow page from your company's website. Use this method to share flows with external users who don't have a Salesforce license, such as customers, partners, or other external users. Because users aren't logging into your site, you don't need to purchase Experience Cloud licenses.
- **[Add a Screen Flow to an Authenticated Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_external_community.htm&release=264.0.0&type=5)**  
    To add a screen flow to a page on your authenticated Experience Cloud website, use an Experience Builder Flow component. Use this method if you have a customer portal or other website that requires users to log in to use.
- **[Embed a Flow in a Visualforce Page for External Users](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_external_vf.htm&release=264.0.0&type=5)**  
    Let external users run your flow by adding the flow to a Visualforce page and distributing that page externally. For example, through a community.