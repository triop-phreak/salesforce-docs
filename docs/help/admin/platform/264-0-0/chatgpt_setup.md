---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e4589574e5078da457af88570d82c012bc1b442694b61d46be0f904811a36ed
title: Set Up Salesforce in ChatGPT (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/chatgpt_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.chatgpt_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 245a9110fcfd82b763195fe01b76700f91c0ca303c70a5b8c6b59f4bdaf0280c
description: Give your teams access to their Salesforce data and skills in ChatGPT. Turn on Salesforce in ChatGPT in Salesforce Go, assign the permission set to ChatGPT users, then turn on the Salesforce plugin in your ChatGPT workspace.
products:
  - Platform
release: "264"
---
# Set Up Salesforce in ChatGPT (Beta)

Give your teams access to their Salesforce data and skills in ChatGPT. Turn on Salesforce in ChatGPT in Salesforce Go, assign the permission set to ChatGPT users, then turn on the Salesforce plugin in your ChatGPT workspace.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, Salesforce Classic, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires ChatGPT Business or ChatGPT Enterprise</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in ChatGPT is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce Go pages, including the Salesforce in ChatGPT (Beta) page, aren't available in sandboxes yet. To test Salesforce in ChatGPT in a sandbox, see [Test Salesforce in ChatGPT in a Sandbox (Beta)](https://help.salesforce.com/s/articleView?id=platform.chatgpt_sandbox.htm&release=264.0.0&type=5 "Try Salesforce in ChatGPT with sandbox data before you roll it out. Salesforce Go isn't available in sandboxes, so you connect ChatGPT to your sandbox yourself. Register ChatGPT as an agent in the Headless Toolkit App, add your sandbox's Salesforce MCP server to ChatGPT, and then install the Salesforce plugin for its skills.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note In some Developer Edition orgs, the Salesforce in ChatGPT (Beta) page doesn't appear in Salesforce Go. If you don't see it, contact your Salesforce account executive.

## How Setup Works

Setup involves two admins in two products. Complete these tasks in order, because users can't log in until Salesforce Go finishes in Salesforce.

1. The Salesforce admin turns on Salesforce in ChatGPT in Salesforce Go and assigns the permission set.
2. The ChatGPT workspace admin turns on the Salesforce plugin in ChatGPT and defines who can use it.
3. Optional: The ChatGPT workspace admin gives permission to create and update Salesforce records in ChatGPT. See [Turn On Record Creation and Updates for Salesforce in ChatGPT (Beta)](https://help.salesforce.com/s/articleView?id=platform.chatgpt_write_setup.htm&release=264.0.0&type=5 "Control whether your users can create and update Salesforce records from ChatGPT. Record creation and updates are off by default. In ChatGPT, grant access to Salesforce write tools and select whether ChatGPT asks users to confirm each change before saving.").

User Permissions Needed   
| To Do This | Where | You Need |
| --- | --- | --- |
| Turn on Salesforce in ChatGPT in Salesforce Go | Salesforce | Customize Application AND View Setup user permissions |
| Assign permission sets | Salesforce | Assign Permission Sets user permission |
| Turn on the Salesforce plugin and record creation and updates | ChatGPT | Owner or admin role in the ChatGPT workspace |

## Requirements

- **Salesforce**: Enterprise, Performance, Unlimited, and Developer editions. The skills that each user can access depend on their Salesforce licenses and access.
- **ChatGPT**: ChatGPT Business or ChatGPT Enterprise for each user.
- **Admins**: A Salesforce admin and a ChatGPT workspace owner or admin. See User Permissions Needed.

## What Salesforce Go Sets Up for You

When you turn on Salesforce in ChatGPT, Salesforce Go does some of the connection setup for you.

- Creates the Salesforce in ChatGPT User permission set.
- Activates the Salesforce MCP server.
- Creates a global managed external client app that connects ChatGPT to your org.

## Turn On Salesforce in ChatGPT in Salesforce

1. From Setup, in the **Quick Find** box, enter Salesforce Go, and then select **Salesforce Go**.
2. On the **Salesforce in ChatGPT (Beta)** page, turn on Salesforce in ChatGPT, and complete the required steps.
3. Assign the Salesforce in ChatGPT User permission set to the users who need access. See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US).

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_tip.png)

Tip If the Salesforce Go page doesn't load correctly, click **Refresh** on the org home page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note If you already configured the Agentforce Sales ChatGPT App, your ChatGPT workspace moves to the Salesforce plugin automatically, but you must complete setup again in Salesforce. Turn on Salesforce in ChatGPT on the new Salesforce in ChatGPT (Beta) page in Salesforce Go, and then assign the Salesforce in ChatGPT User permission set to your users. Your existing Agentforce Sales ChatGPT App User permission set stays in your org, but use the new permission set going forward. If Salesforce in ChatGPT stops working after the move, or users see We couldn't confirm the connection when they log in, turn Salesforce in ChatGPT off and on again in Salesforce Go. Then check that users have the permission set.

## Turn On the Salesforce Plugin in ChatGPT

1. In ChatGPT, open your workspace settings and go to the plugin settings.
2. Find the **Salesforce** plugin.
3. Turn on the plugin, and choose which members of your workspace can use it.
4. Accept the terms, and then click **Publish**.
5. When prompted, sign in with your Salesforce credentials.

Only users who have the Salesforce in ChatGPT User permission set in Salesforce _and_ access to the plugin in ChatGPT can connect. To add users later, assign the permission set and give them access in ChatGPT. To let users create and update records, see [Turn On Record Creation and Updates for Salesforce in ChatGPT (Beta)](https://help.salesforce.com/s/articleView?id=platform.chatgpt_write_setup.htm&release=264.0.0&type=5 "Control whether your users can create and update Salesforce records from ChatGPT. Record creation and updates are off by default. In ChatGPT, grant access to Salesforce write tools and select whether ChatGPT asks users to confirm each change before saving.").

Next, share [Sign In to Salesforce in ChatGPT (Beta)](https://help.salesforce.com/s/articleView?id=platform.chatgpt_sign_in.htm&release=264.0.0&type=5 "Connect ChatGPT to your Salesforce account so that you can work with your Salesforce data in ChatGPT.") with your users.

1. **[Turn On Record Creation and Updates for Salesforce in ChatGPT (Beta)](https://help.salesforce.com/s/articleView?id=platform.chatgpt_write_setup.htm&release=264.0.0&type=5)**  
    Control whether your users can create and update Salesforce records from ChatGPT. Record creation and updates are off by default. In ChatGPT, grant access to Salesforce write tools and select whether ChatGPT asks users to confirm each change before saving.
2. **[Security, Permissions, and Data Handling for Salesforce in ChatGPT (Beta)](https://help.salesforce.com/s/articleView?id=platform.chatgpt_security.htm&release=264.0.0&type=5)**  
    Salesforce in ChatGPT uses the same permission model as the rest of Salesforce. ChatGPT sees only the data that each user has access to. Your company's contract with OpenAI governs how the data is handled after it leaves Salesforce.
3. **[Test Salesforce in ChatGPT in a Sandbox (Beta)](https://help.salesforce.com/s/articleView?id=platform.chatgpt_sandbox.htm&release=264.0.0&type=5)**  
    Try Salesforce in ChatGPT with sandbox data before you roll it out. Salesforce Go isn't available in sandboxes, so you connect ChatGPT to your sandbox yourself. Register ChatGPT as an agent in the Headless Toolkit App, add your sandbox's Salesforce MCP server to ChatGPT, and then install the Salesforce plugin for its skills.