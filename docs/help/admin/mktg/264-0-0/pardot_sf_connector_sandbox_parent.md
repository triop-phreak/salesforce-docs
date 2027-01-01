---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e1b0eea8f5a3dc6dfe2333275420496e0f2b58e839aceb1171480dc679a8f85
title: Account Engagement Sandboxes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_sandbox_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_sandbox_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49827a8f11aaa941955c6c7ef904f508c50c6e2e1e2feca42972cb479ba5ef88
description: Test new features, integrations, and other high-stakes changes with an Account Engagement sandbox. Sandboxes are isolated test environments so you can make sure everything is working as expected before pushing changes to your production org.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Account Engagement Sandboxes

Test new features, integrations, and other high-stakes changes with an Account Engagement sandbox. Sandboxes are isolated test environments so you can make sure everything is working as expected before pushing changes to your production org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Advanced</strong> and <strong>Premium</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><span>Available for an additional cost in: Account Engagement <strong>Plus</strong> Edition</span></td></tr></tbody></table>

To get the most out of a sandbox, aim to make it a replica of your production org. Here are some key items to consider recreating in your sandbox:

- Automation rules, completion actions, and Engagement Studio programs
- Content such as forms and email templates
- Salesforce Connector settings, including prospect sync rules

After testing in your sandbox, you can manually recreate changes in your production org with confidence. To copy changes to production in bulk, set up the [Account Engagement Sandbox-to-Production Flow](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_sandbox_flow.htm&release=264.0.0&type=5 "Copy changes and content from your Account Engagement sandbox to a production org with a preconfigured flow in Flow Builder. First, set up authentication between your sandbox org and the production org. Then, test the flow and add the flow component to record pages so that you can easily push changes to production.").

- **[Create a Sandbox for Account Engagement](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_sandbox.htm&release=264.0.0&type=5)**  
    To test configuration updates, integrations, and other high-stakes changes before you implement them, create an Account Engagement sandbox.
- **[Set Up the Account Engagement Sandbox-to-Production Flow](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_sandbox_flow.htm&release=264.0.0&type=5)**  
    Copy changes and content from your Account Engagement sandbox to a production org with a preconfigured flow in Flow Builder. First, set up authentication between your sandbox org and the production org. Then, test the flow and add the flow component to record pages so that you can easily push changes to production.