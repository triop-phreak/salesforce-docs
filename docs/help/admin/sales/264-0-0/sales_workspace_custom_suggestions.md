---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e941a460a6ef8ee8b5c44e4f1120a5bd5e1ded8db439c75658539c54b15deb8c
title: Show Your Own Signals on Sales Workspace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_workspace_custom_suggestions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_workspace_custom_suggestions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59dfe21c6e12403cea0415e11def2439f1da289809bae5d7a08d4f2fcf7bebb8
description: Help your sales reps work more efficiently by surfacing signals specific to your operating model. Write custom recommendations using a Flow or Apex job so that sellers get guidance that matches the way your teams sell.
products:
  - Sales Cloud
release: "264"
---
# Show Your Own Signals on Sales Workspace

Help your sales reps work more efficiently by surfacing signals specific to your operating model. Write custom recommendations using a Flow or Apex job so that sellers get guidance that matches the way your teams sell.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Sales</strong> editions with the Sales Foundation add-on.</td></tr></tbody></table>

Sales Workspace comes with a set of standard signals, but your sales process can call for guidance that those signals don’t cover. Add your own custom signals to bring recommendations from an employee agent that your team already built, or from business logic that reflects how your reps work, into the same prioritized signals feed.

Custom signals are extra rows in the Sales Workspace feed. You decide which records appear and which action sellers take. If you are new to this process, you can leverage the default flow templates, Create Custom Recommendations and Create Custom Recommendations with Action, to orient yourself on how a custom insight is created.

To generate these signals, you clone default flow templates and configure them with your unique signal definitions. You then associate standard or custom actions with these recommendations so your users can act on the data immediately.

The action for a custom signal determines which flow to clone. For a standard action, such as updating a field, clone the Create Custom Recommendations flow. For a custom action, such as an agent quick action, clone the Create Custom Recommendations with Action flow.

1. From Setup, in the Quick Find box, enter Workspace Signals, and then select **Workspace Signals**.
2. Click **Create Signal Types** and follow the onscreen setup flow to define and save the signal.
3. To complete the setup flow, click **Done**.
    
    The new signal appears in the Custom Workspace Signals section.

- **[Set Up Custom Recommendations with Standard Actions](https://help.salesforce.com/s/articleView?id=sales.sales_workspace_create_custom_recommendations_flow.htm&release=264.0.0&type=5)**  
    To add a custom signal that uses a standard action to the feed, clone the Create Custom Recommendations flow.
- **[Set Up Custom Recommendations with Custom Actions](https://help.salesforce.com/s/articleView?id=sales.sales_workspace_create_custom_recommendations_with_action.htm&release=264.0.0&type=5)**  
    To add a custom signal that uses a custom action to the feed, clone the Create Custom Recommendations with Action flow.
- **[Automate Cleanup for Custom Recommendations](https://help.salesforce.com/s/articleView?id=sales.sales_workspace_clean_custom_recommendations_flow.htm&release=264.0.0&type=5)**  
    To automatically remove expired or declined recommendations from the feed, activate a Clean Custom Recommendation flow.