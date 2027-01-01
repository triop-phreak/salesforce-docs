---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59adba7fbb4b7ca3ba01f87ea5417467d942ee48738a7352684818fb90ebc848
title: Work with Actionable Lists Created from Data 360 Data Model Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/actionable_list_data360_work_with_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.actionable_list_data360_work_with_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3785fcf479c5984cfcf1137991ca448b2ac0679a1b6b0ad97a45a3d4b465411
description: Set priority, assign Omniscripts for guided interactions, and assign actionable lists to users to engage with prospects, including existing customers.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Work with Actionable Lists Created from Data 360 Data Model Objects

Set priority, assign Omniscripts for guided interactions, and assign actionable lists to users to engage with prospects, including existing customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Clouds that have Industry Sales Excellence and Data 360 licenses</td></tr></tbody></table>

After you create an actionable list, prepare it for your users and keep its membership current as your Data 360 data changes.

To understand who can view, edit, and delete list members after you share a list, review [How Actionable List Sharing Works](https://help.salesforce.com/s/articleView?id=ind.actionable_list_sharing_model.htm&release=264.0.0&type=5 "Sharing works differently for an actionable list and for its members. A list uses standard sharing, but a member doesn't. Understanding both models helps you troubleshoot unexpected access and plan sharing before you roll out a list to your team.").

**Add the latest records**: To update a list with the latest Data 360 data, open the list and click **Add Latest Records** quick action. The list membership updates to match the current data, and records that are newly added to the list are assigned the default status defined for the list.

Map your objectives and actions with resource links.

 
| Objective | Link to Resources |
| --- | --- |
| As list creators, set a priority and configure an Omniscript in actionable lists. View list members and configure and assign lists to users. | [Configure and Assign Actionable Lists](https://help.salesforce.com/s/articleView?id=ind.configure_actionable_lists.htm&release=264.0.0&type=5 "Prioritize actionable lists based on business goals, and help agents engage with prospects.") |
| As users, prioritize your daily tasks in the Outreach List. Click a prospect in an Outreach List to view the record details. | [Outreach List](https://help.salesforce.com/s/articleView?id=ind.the_outreach_list_component.htm&release=264.0.0&type=5 "Help your sales or service reps get the most out of their prospect engagements with Outreach List in the split view. Enable the reps to effortlessly and efficiently cross-sell products, collect outstanding dues, and provide advisory services to prospects, including existing customers.") |
| As users, perform engagements by using preconfigured call scripts, actions to complete transactions, and features to take notes on the outcome of a call and to send feedback surveys. | [Actionable List Engagement](https://help.salesforce.com/s/articleView?id=ind.actionable_list_engagement.htm&release=264.0.0&type=5 "Help your sales agents and service agents engage with the prospects, including existing customers, interested in a product or service, such as an insurance or vacation package. Allow agents to complete an engagement seamlessly without having to leave the sales console. They can document a prospect's responses, complete transactions, and wrap up the engagement by taking notes and scheduling a follow-up meeting.") |

## Considerations for Lists That Use Data 360 Data Model Objects

Consider these limitations when you work with lists that use Data 360 data model objects:

- You can't customize the columns in the list builder. The columns come from the DMO used by the Actionable List Definition.
- After you save a list, you set member statuses on individual records, but you can't change the statuses that are available. The available statuses come from the Actionable List Definition.