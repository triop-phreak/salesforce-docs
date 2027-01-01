---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ca6709fa2763a50682f8b5d8ea338d1102b207e2cac4dd163a021775f23464f
title: Set Up Service Cloud with Claude Cowork
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/task_service_onboarding_claude_cowork.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.task_service_onboarding_claude_cowork.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 687dbc57deefc43a98efa57b147c322b1f945c31f97b6928de09ab1251bf0557
description: Turn on Service Onboarding with AI, open Claude Cowork, and select a setup mode to start onboarding.
products:
  - Service Cloud
release: "264"
---
# Set Up Service Cloud with Claude Cowork

Turn on Service Onboarding with AI, open Claude Cowork, and select a setup mode to start onboarding.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support features in Service Cloud.">View supported editions</a>.</td></tr></tbody></table>

## Prerequisites

Before you start, activate the Headless 360 MCP server in your org and connect it to Claude Cowork. Some tasks require a Salesforce admin.

1. Headless 360 MCP server is active in your Salesforce org and you have its server URL. See [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).
2. Claude Cowork is connected to the Salesforce (Beta) MCP server by using the Server URL. See [Configure Claude](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/claude.html).

## Enable Service Onboarding with AI

1. From Setup, in the Quick Find box, enter Service Onboarding with AI.
2. Select **Service Onboarding with AI**.
3. Review the beta disclaimer, and then turn on the **Service Onboarding with AI (Beta)** toggle.
4. In the Claude Cowork tile, click **Get Started**.
5. On the Claude Cowork page, click **Open Claude Cowork**.
6. In the confirmation message, click **Open**. Claude Cowork opens in the Claude app.

## Start an Onboarding Session

1. In Claude Cowork, describe what you want to set up. For example, enter Use headless 360 and help me set up Service Cloud.
2. When Claude asks how you want to proceed with onboarding, select a setup mode:
    - Select **Guided setup** if you're new to Service Cloud. Claude asks you a few questions about your support team and configures the settings for you.
    - Select **Expert mode** if you're familiar with Service Cloud. You choose the features, and Claude configures them directly.
3. Follow the prompts in Claude to answer questions, review and approve the setup plan, and respond to feature-specific prompts during setup.
4. Review the final implementation report, and run the validation sequence to verify that all configured features are active.

Claude configures your Service Cloud environment according to your requirements. The final implementation report lists any manual tasks that you must complete finishing your configuration.