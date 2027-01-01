---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 366ec35123c2f7ef7b6ce3d4f00a251eb0a617e9f0db04f6213dbda8aa25d852
title: How Agentforce Prospecting Runs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agent_prospecting_how_it_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agent_prospecting_how_it_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92ba2e2a722e7d533f63ac18ba9ef8f9f4e4896a57a05aeadb3cbd7781505a2d
description: Prospecting agents run automatically on a schedule or manually from a report or account. The run type determines which accounts the agent researches, which limits apply, and how the agent assigns prospects.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# How Agentforce Prospecting Runs

Prospecting agents run automatically on a schedule or manually from a report or account. The run type determines which accounts the agent researches, which limits apply, and how the agent assigns prospects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Sales or Agentforce for an Industry add-on, or in Agentforce 1 Sales and Industry Editions where included. Requires each user to have the Agentforce for Sales or Agentforce for an Industry add-on to access actions.</td></tr></tbody></table>

## Types of Runs

- **Scheduled report runs:** Automatic weekly runs on the day, time, and time zone set during agent configuration. The agent researches the eligible accounts in its reports.
- **Manual report runs:** On-demand runs that a sales rep starts by clicking **Run Agent**. The agent researches the eligible accounts in the same reports as the scheduled report runs.
- **Manual account runs:** On-demand runs that a sales rep starts by clicking **Generate Prospects from Account** on an account record. The agent researches only the account that the run initiates from. The account doesn't need to be in a configured report.

Report runs, both scheduled and manual, apply the qualification criteria, data sources, record creation settings, prospect assignment rules, and open-prospect limits defined during agent configuration. After the agent successfully researches an account in a report run, it skips that account in later report runs for one calendar month, even if it finds no prospects.

If **Limit Repeated Prospecting** is on, the agent also pauses researching a company after it finds the number of prospects that you set. To research every account on every report run, turn on **Research All Accounts on Every Run** in the agent's configuration.

Manual account runs skip the one-month wait and the open-prospect limit check. Prospects from a manual account run that are waiting for approval still count toward the rep's open-prospect limit and can reduce capacity for later report runs.

Use scheduled report runs to keep prospects flowing to your reps' prospecting pages. Use a manual account run when a rep wants prospects from one account right away.

Users need the Sales Agentic Prospecting Manager permission set to start a manual run.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_note.png)

Note Previews during setup aren't runs and don't generate prospects.

## What Happens During a Run

When a run is triggered, the agent performs these actions.

1. **Account research and qualification:** The agent researches data from your CRM and any connected data vendors. It then evaluates that data against your required account criteria. Accounts that meet them move on to the next step. Accounts that don't are marked as disqualified. This step happens only during scheduled and manual report runs. Manual account runs, which start from an account's record page, skip qualification.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_note.png)
    
    Note
    
    - The agent looks only at accounts from the Salesforce reports added during agent configuration. It works through the accounts in the order that they appear in each report.
    - The assignment criteria and any additional users selected also determine which accounts the agent looks at.
2. **Prospect research and qualification:** For each qualified account, the agent generates target job titles, such as VP of Sales, Chief Operating Officer, or Head of BDR, based on your prospect criteria. It searches your CRM for matching records based on the record type selected in the configuration, and then checks connected data vendors for potential net-new prospects. The agent stops researching when it reaches the maximum number of prospects set during agent configuration.
3. **Record creation for new prospects:** The agent automatically creates records for qualified, net-new prospects found through a connected data vendor. For more details, see [How Agentforce Prospecting Creates Lead and Contact Records](https://help.salesforce.com/s/articleView?id=sales.sales_agent_prospecting_record_creation.htm&release=264.0.0&type=5 "Find out when your prospecting agent creates records, which fields it populates, and how it avoids creating duplicate records.").
4. **Prospect assignment:** The agent assigns qualified prospects to licensed prospecting users by using the assignment rules in your agent configuration.
5. **Prospecting page population:** The agent adds qualified prospects with an email address or callable phone number to the Prospecting page, where sales reps review and approve them. Each prospect includes a short summary explaining why it qualified.

## Data Accessed During a Run

During a run, the agent accesses data from your CRM based on the permissions of the user who runs the agent. Data vendor access is configured at the org level. Depending on your setup, the agent can use:

- Account, lead, and contact data from Salesforce CRM
- Synced emails and meetings through Einstein Activity Capture
- Call insights and transcripts from Einstein Conversation Insights
- Data from vendors, such as ZoomInfo, when connected