---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8faa70cb18a2854383f1cb9864186b6ddedd534bd1a05fe595893f05e2f53ca7
title: Use Run My Day
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_runmyday_navigate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_runmyday_navigate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a999aae6720174163471c7ac7484905fc40425d35ac599b493395e53eaeac706
description: View prioritized daily alerts and take action from Run My Day.
products:
  - Financial Services
release: "264"
---
# Use Run My Day

View prioritized daily alerts and take action from Run My Day.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d343200e68">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d343200e68 ">To view Run My Day:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d343200e68 ">Einstein for Financial Services user permission</td>

          </tr>
        </tbody>
      </table>

1. Navigate to your home page.
    
    The Run My Day Greeting component shows a personalized greeting and a summary of your daily meetings and alerts. The first group with insights is selected by default.
2. Select a group in the Groups column.
    
    Groups with a red triangle have overdue actions. Groups with an amber indicator need attention today. Start with the most urgent group.
3. Select an insight card to view its alerts.
    
    Cards are ranked by priority. Each alert represents a specific client or record that meets the card's criteria.
    
    Run My Day uses three urgency states:
    
    - **Urgent**: A red triangle indicates that an action is overdue or past a hard deadline.
    - **Attention needed**: An amber indicator means the alert is approaching a threshold or deadline and should be addressed today.
    - **None**: The alert is at normal priority.
    
    Parent groups inherit the highest-severity indicator of any child insight card.
4. Select an action from the alert's action menu.
    
    Available actions depend on the insight card and your admin's definition. Actions include Draft Email, Draft Call Talking Points, Snooze, and Dismiss.
    
    Some insight cards don't support Snooze or Dismiss, depending on how your admin configures them.