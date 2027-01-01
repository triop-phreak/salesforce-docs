---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b71f9f733377dc1f3a64740c34ad5bde2b210c0007232e365b0ae916542cc10
title: Turn On and Configure Sales with Sales Initial Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/setup_sales_basics_admin.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.setup_sales_basics_admin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95eb405b0dd56f260182a46e2cb3f8f7178989377794cc6848e172cde13d62e5
description: Get up and running with essential sales capabilities from day one with Sales Initial Setup. Connect your email domain, add sellers and set quotas, import your sales data, and set up Slack.
products:
  - Sales Cloud
release: "264"
---
# Turn On and Configure Sales with Sales Initial Setup

Get up and running with essential sales capabilities from day one with Sales Initial Setup. Connect your email domain, add sellers and set quotas, import your sales data, and set up Slack.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Einstein 1 Sales</strong>, and <strong>Agentforce 1 Sales</strong> editions with Sales Cloud only.</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To set up and configure Sales Initial Setup: | View Setup and Configuration AND Customize Application OR Modify All Data |
| To give Salesforce users access to the features in Sales Initial Setup: | View Setup and Configuration AND Customize Application AND View Setup |

The setup opens automatically for Salesforce admins in Sales Cloud-only orgs upon first login when all Sales Initial Setup steps aren't complete. To get to Sales Initial Setup anytime, from the gear menu, select **Salesforce Go**, and then search for Sales Initial Setup on the Salesforce Go Initial Setup tab.

#### See Also

- [Considerations for Sales Initial Setup](https://help.salesforce.com/s/articleView?id=sales.setup_sales_basics_considerations.htm&release=264.0.0&type=5 "Before starting Sales Initial Setup, review these considerations.")
- [Automate Your Workflow with Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_use_eac.htm&type=5&language=en_US)
- [Get Started With Slack in Salesforce](https://help.salesforce.com/s/articleView?id=slack.slack_salesforce_setup.htm&language=en_US)

## Turn On Sales Features

When you turn on Sales Initial Setup, the system automatically enables these features:

- [Einstein Activity Capture (EAC)](https://help.salesforce.com/s/articleView?id=sales.einstein_sales_aac.htm&language=en_US)—keeps sales teams' records up to date by capturing email and calendar activity automatically. Frees sellers from manual updates so they can spend more time with customers.
- [Einstein Conversation Insights (ECI)](https://help.salesforce.com/s/articleView?id=sales.call_coaching.htm&language=en_US)—equips sales teams with insights from customer calls so they understand what drives successful conversations. Helps sales managers coach effectively and improve deal outcomes.
- [Pipeline Forecasting](https://help.salesforce.com/s/articleView?id=sales.forecasts3_setup_intro.htm&language=en_US)—shows sales teams a clear picture of expected revenue so they know where to focus. Help leaders spot risks early and guide teams with data-backed decisions.
- [Pipeline Inspection](https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection.htm&language=en_US)—gives sales teams a consolidated view of pipeline metrics, opportunities, week-to-week changes, AI insights, and activity data. Helps sellers prioritize key opportunities and forecast revenue more accurately.
- [Lead Intelligence View](https://help.salesforce.com/s/articleView?id=sales.leads_intelligence_view.htm&language=en_US)—gives sales teams a centralized place to monitor lead activity and engagement metrics, get actionable insights, take actions, and update records.
- [Contact Intelligence View](https://help.salesforce.com/s/articleView?id=sales.contacts_intelligence_view.htm&language=en_US)—gives sellers a single place to view contact activity and engagement metrics, get AI insights, take action, and update records.
- [Account Intelligence View](https://help.salesforce.com/s/articleView?id=sales.account_intelligence_view.htm&language=en_US)—prioritizes your accounts based on activity and opportunity data. View account activity, vital opportunity metrics, review cases, and log activities, in a single view.
- [Account Plans](https://help.salesforce.com/s/articleView?id=sales.account_plans.htm&language=en_US)—provides a dedicated workspace to nurture and grow key accounts. Captures customer needs, analyzes strengths and weaknesses, and tracks objectives with measurable metrics.

During Sales Initial Setup, we create these configurations for you.

- An Einstein Activity Capture configuration with default values, if a configuration doesn't exist.
- The seller role, if your org doesn't have any roles.

## Connect Your Email Domain

To turn on automatic syncing of emails, calendar events, and contacts, connect your email provider.

1. If Einstein Activity Capture isn't set up, select your email provider: Gmail, Microsoft Office 365, or Microsoft Exchange.
2. Follow the provider-specific steps to connect your email and calendar.
3. Review your configuration summary.
4. If Einstein Activity Capture is set up, you see a read-only view of your current configuration. Select which configuration to use for the sellers you add in the next step, or edit your settings in the Einstein Activity Capture setup page.
5. [Monitor your team’s status](https://help.salesforce.com/s/articleView?id=sales.eac_setup_status_and_metrics.htm&language=en_US) to make sure they’ve connected their email accounts and are actively adopting Einstein Activity Capture features.

## Add Sellers

Add your sales team members and give them access to the features they need. You can add sellers manually, select existing users, or upload from a CSV file.

1. Add sellers using your selected method and save.
    
    Each seller gets:
    
    - A role, if they don't already have a role assigned.
    - A standard user profile.
    - Access to Einstein Conversation Insights, Einstein Activity Capture, Account Plans, Pipeline Forecasting, and Pipeline Inspection.
    - Added to your Einstein Activity Capture configuration.
2. Review the list of sellers on the Review tab to confirm all sellers meet the required criteria.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_get_started-264-0-0-production-enus/f6584013-d304-4b20-88f2-49db2b76bf71/images/icon_note.png)

Note When you import sellers via CSV, this step doesn't update right away. We email you the success or failure status of each seller uploaded. You can see the sellers that you added in the Review tab of the Add Sellers step in Sales Initial Setup in Salesforce Go.

## Set Quotas for Your Team

This step becomes available after you add at least one seller.

1. Enter a quota for each seller for the current month or quarter. Or assign the same quota for all sellers, and then edit individual quotas as needed.
2. Assign quotas to any new sellers that you add later.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_get_started-264-0-0-production-enus/f6584013-d304-4b20-88f2-49db2b76bf71/images/icon_note.png)

Note All sellers must have a quota in an active forecast type before you can proceed to the next step.

## Import Your Sales Data

Upload your existing customer and opportunity data.

1. Select which object types to import. You can import any or all of these objects: Leads, Accounts, Contacts, or Opportunities.
2. Follow the import process for each selected object type.
3. Map your data fields to Salesforce fields.

The step completes when at least one record exists for one of the four object types or when an upload is queued.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_get_started-264-0-0-production-enus/f6584013-d304-4b20-88f2-49db2b76bf71/images/icon_note.png)

Note You can also get the sales record data you uploaded from the respective object views in Salesforce.

## Connect Slack to Salesforce

Use Slack in Salesforce so sellers can access conversations directly in record pages and edit records from inside Slack. To connect Slack to Salesforce, go to the Guided Slack Setup and follow the setup steps.

## Access Sales Initial Setup After Completion

Return to the Sales Initial Setup anytime using the Sales Initial Setup card on the Salesforce Go home page.