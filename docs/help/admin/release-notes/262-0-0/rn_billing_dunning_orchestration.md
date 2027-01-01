---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 951b668db261d0ffac1fc2a7668a02bf5483987866136ca17cd25c9f2d3e79cb
title: Automate Dunning Workflows by Using Dynamic Revenue Orchestrator Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_billing_dunning_orchestration.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_dunning_orchestration.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 594579feba2c36cd129d05e1e94f7a2160a4876481dc75fff7e006e64442c077
description: You can now automate the entire dunning journey from sending email reminders to manual recovery on payment collections. By using the out-of-the-box Dynamic Revenue Orchestrator templates, you can automatically send payment reminders for due and overdue invoices. You can also customize the dunning workflow as per your business needs and customer segments to streamline revenue collection and make the outreach more effective.
products:
  - Cross Cloud
release: "262"
---
# Automate Dunning Workflows by Using Dynamic Revenue Orchestrator Templates

You can now automate the entire dunning journey from sending email reminders to manual recovery on payment collections. By using the out-of-the-box Dynamic Revenue Orchestrator templates, you can automatically send payment reminders for due and overdue invoices. You can also customize the dunning workflow as per your business needs and customer segments to streamline revenue collection and make the outreach more effective.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Billing license.

**Who:** To configure dunning orchestration, you need the Billing Admin permission set. To automate dunning orchestration, you need the Billing Operations User or the Billing Collections and Recovery Specialist permission set.

**How:** Select **Salesforce Go** from the gear menu or from the main Setup menu.

Navigate to the Features tab and filter Cloud by Revenue to view the Dynamic Revenue Orchestrator feature. Turn on Dynamic Revenue Orchestrator and then in the Unlock Advanced Functionality section, turn on Future-Dated Steps.

In Setup, find and select **Billing Settings**, and then turn on Automate Dunning Orchestration.

Go back to the Initial Setup tab in Salesforce Go. Then, filter Cloud by Revenue and Category by Data Pack to view and install the Dunning Orchestration Solution. After installation, a new fulfillment workspace named Collections Dunning Orchestration Workspace is added to your Salesforce org.

To initiate automated dunning emails on collection plans, click **Initiate Dunning Orchestration** on the collection plan record.

#### See Also

- [Streamline Revenue Collection with the Dunning Orchestration Solution](https://help.salesforce.com/s/articleView?id=release-notes.rn_go_dunning_orchestration_solution_bundle.htm&release=262.0.0&type=5 "Accelerate your collections process and reduce overdue invoices with an automated dunning experience. With the Dunning Orchestration Solution, you can automatically manage payment reminders by using Dynamic Revenue Orchestrator templates. Design segment-based dunning journeys to target specific customer groups for a more efficient revenue recovery.")
- [Manage Collections with the Billing Employee Assistance](https://help.salesforce.com/s/articleView?id=release-notes.rn_rev_agentforce_manage_collections.htm&release=262.0.0&type=5 "Transform collections and billing operations by using Billing Collections Management, now available in the Billing Employee Assistance Agent. Identify billing insights based on payment history, disputes, and outstanding balances. Simplify account billing health summaries, and get recommendations for data-backed dunning strategies by customizing the default global prompt template.")
- [_Salesforce Help_: Configure Dunning Orchestration](https://help.salesforce.com/s/articleView?id=ind.billing_dunning_orchestration.htm&language=en_US)