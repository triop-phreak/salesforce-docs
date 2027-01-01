---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 489667aa0867ec05096c7ca155cb8e6375edfb4ffcb91a1d14f246107504ab80
title: Setup with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setup_agentforce_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6a958b43a6941dce2fff6b2571c51b3ca180dcb20c5a73fc8c399d58fb140d0
description: Salesforce's new agent-driven Setup experience streamlines administrative tasks with the help of an AI assistant. Powered by the Atlas Reasoning Engine, its conversational interface allows you to ask questions or give commands using natural language. Activities such as creating objects, Lightning pages, and flows; managing users and user access; and troubleshooting formulas are more efficient and intuitive, with reduced navigation and fewer clicks.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Setup with Agentforce

Salesforce's new agent-driven Setup experience streamlines administrative tasks with the help of an AI assistant. Powered by the Atlas Reasoning Engine, its conversational interface allows you to ask questions or give commands using natural language. Activities such as creating objects, Lightning pages, and flows; managing users and user access; and troubleshooting formulas are more efficient and intuitive, with reduced navigation and fewer clicks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited, and Developer</strong> Editions with <strong>Foundations</strong> or <strong>Agentforce 1</strong> Editions</td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_tip.png)

Tip

You can share feedback about Setup with Agentforce in the dedicated [Trailblazer Community group](https://trailhead.salesforce.com/trailblazer-community/groups/0F9KX000000ijnW0AQ?tab=discussion&sort=LAST_MODIFIED_DATE_DESC).

## What Can Setup with Agentforce Do?

The Setup agent supports many administrative tasks, including:

- Troubleshooting user access
- Managing users
- Managing permission sets, permission set groups, organization-wide defaults, and sharing rules
- Creating custom objects and fields
- Creating and managing flows
- Getting information from Salesforce Help
- Navigating to the right Setup page to complete a task
- Creating a custom report type
- Creating Lightning pages
- Creating, modifying, and getting an explanation of formulas
- Getting information about org health, usage, and licenses
- Many other administrative tasks. [See all tasks that the Setup agent can help with.](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_capabilities.htm&release=264.0.0&type=5 "Review all the available features and tasks that Setup with Agentforce supports. Setup with Agentforce can assist with many common administrative tasks in Setup to help streamline your work and increase efficiency.")

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Setup with Agentforce isn't supported in Government Cloud.

## How Do I Use Setup with Agentforce?

The Setup agent is available from every page in Setup. You can chat with the agent in the Agentforce panel while still viewing and navigating through Setup. And when necessary, the conversation can transition into a full-sized agentic experience that opens new conversations in different console tabs and includes a canvas to display rich content such as record details, list views, and metadata previews.

Setup with Agentforce also enhances the Setup Home page with a prompt bar, org health and usage metrics, and conversation recommendations to let you quickly get started working with an agent to complete common tasks.

The Setup agent respects user permissions, and doesn’t make any changes without your approval. Reply to the suggested change with “Confirm,” “Proceed,” or “Yes,” for example, and the agent makes the suggested changes.

## Why Use Setup with Agentforce?

Setup with Agentforce helps you complete repetitive work faster and more efficiently. For example, instead of navigating through multiple Setup pages to create a permission set, enable its permissions, and assign it to users, you can describe what you need in natural language and let the Setup agent complete these steps with your approval.

The Setup agent can also provide quick access to information that would otherwise require manual queries or investigation. For example, when troubleshooting user access issues, the agent can quickly check permission set assignments, profile settings, and sharing rules without requiring you to write SOQL queries or check multiple pages.

Setup with Agentforce can help experienced admins save time on routine tasks, letting them focus on strategic work. The Setup agent can help quickly gather insights about an org, such as user license counts, permission set assignments, or configuration details, which makes maintenance and cleanup more efficient. For newer admins, Setup with Agentforce can reduce complexity by providing step-by-step guidance for common tasks. The Setup agent can also answer questions about Salesforce features and administrative procedures, drawing from Salesforce documentation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note We recommend that you use Setup with Agentforce instead of the Agent for Setup released in March 2025. Setup with Agentforce supports many more Setup tasks and is updated automatically with new functionality. If you're looking for documentation on the previously released Agent for Setup, see [this guide](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/setup_agent_original.pdf).

- **[Get Started with Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_quickstart.htm&release=264.0.0&type=5)**  
    Get up and running with Setup with Agentforce by setting up permissions and enabling the feature. See what the Setup agent can do through asking example questions.
- **[Configure Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_configuration.htm&release=264.0.0&type=5)**  
    Before you can use the Setup agent, you must enable Setup with Agentforce.
- **[Grant Permissions to Use Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_permissions.htm&release=264.0.0&type=5)**  
    Review access requirements for Setup with Agentforce and how to configure this access for users. All users must be assigned permissions to turn on or use the Setup agent.
- **[Set Up Enhanced Conversation Recommendations](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_personalization.htm&release=264.0.0&type=5)**  
    By default, Setup with Agentforce conversation recommendations are personalized using your Setup Audit Trail and your Setup agent conversations. To improve your recommendations in searches and agent conversations, turn on Enhanced Conversation Recommendations. This feature collects your page views, CRUDs (create, read, update, and delete actions), and other runtime data, and then exports your insight to Data 360 and the personalization layer to improve Setup agent recommendations.
- **[Setup Home with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_home.htm&release=264.0.0&type=5)**  
    In Winter ’26, Setup Home was redesigned to provide a more efficient experience, and enhanced with dedicated tiles from Salesforce Go and more. Agentforce takes that new Home page and gives it an AI upgrade, adding a prompt bar where you can ask questions or enter a prompt to start working with the agent.
- **[Use Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_use.htm&release=264.0.0&type=5)**  
    You can get started with Agentforce from any page in Setup.
- **[Explore What Setup with Agentforce Can Do](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_capabilities.htm&release=264.0.0&type=5)**  
    Review all the available features and tasks that Setup with Agentforce supports. Setup with Agentforce can assist with many common administrative tasks in Setup to help streamline your work and increase efficiency.
- **[Setup with Agentforce Usage Model](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_usage.htm&release=264.0.0&type=5)**  
    Setup with Agentforce uses generative AI and Data 360 to ingest, store, and process data.
- **[Considerations for Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_considerations.htm&release=264.0.0&type=5)**  
    When using Setup with Agentforce, keep these supported functionality, usage, limitations, and other considerations in mind.
- **[Remove Unused Setup Page Search Metadata](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_delete_dc_artifacts.htm&release=264.0.0&type=5)**  
    Delete leftover Setup Page Search Metadata artifacts in Data 360 to reclaim storage without affecting the Setup agent.

#### See Also

- [Salesforce Help: _About Einstein Generative AI_](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&language=en_US)