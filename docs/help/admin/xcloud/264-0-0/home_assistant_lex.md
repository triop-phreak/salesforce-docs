---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 188d0be95f7a6b28c9615248e8c6f1592f2bea68f4177ef124c276d10bd96283
title: View Important Updates with the Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/home_assistant_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.home_assistant_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37f6aaf9dc75df2e922d6a14497f7c6b71ddaf631450cfdf0b813cbe2686836b
description: Use the Assistant on the Home page in Lightning Experience to view important updates over the course of your day.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# View Important Updates with the Assistant

Use the Assistant on the Home page in Lightning Experience to view important updates over the course of your day.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Click different leads or opportunities to go to the record’s detail page.

![Assistant sidebar on Home page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/home_assistant_recommendations.png)

The following updates appear in the Assistant:

- Leads assigned to you today
- Opportunities with overdue tasks (for up to 90 days after the Close Date)
    
    These updates stop appearing 90 days after the opportunity’s Close Date, even if tasks are still overdue.
- Opportunities with no activity in 30 days
- Opportunities with no open activity
- Overdue opportunities
    
    Opportunities are overdue if they’re still open after the Close Date. These updates stop appearing if it’s been over 8 days since the Close Date.

Up to 10 updates are shown at a time. Updates about leads appear before updates about opportunities. Opportunity updates are arranged in order of close date.

- If you have Einstein Activity Capture enabled, you won’t see the updates about opportunities with no open activity or no activity in 30 days.
- The Assistant doesn’t show tasks due today or overdue tasks that aren’t tied to an opportunity. The Today’s Tasks component is an alternative that’s available on the Home page, and it shows a list of your tasks due today.
- If you don’t have access to activities on opportunities or if the opportunity pipeline is off, you instead see recommendations for opportunities that have close dates over the next 90 days.

Buttons for different actions (such as **New Task**) automatically appear under most Salesforce configurations, but you may need to make some updates if you’ve customized global actions or publisher layouts.

Actions need to exist as global actions in order to appear in the Assistant. From Setup, enter Global Actions in the Quick Find box, then select **Global Actions**. Make sure the following actions are available. The Label can be anything, but we recommend something simple, like New Task, New Event, or Email.

Required Settings for Global Actions    
| Allows user to | Action Type | Target Object | Name |
| --- | --- | --- | --- |
| Create a new task | Create a Record | Task | NewTask |
| Create a new event | Create a Record | Event | NewEvent |
| Send an email | Send Email | Outgoing Email | SendEmail (not required) |

To display actions, they also need to be included in the related global publisher layouts. From Setup, enter Publisher Layouts in the Quick Find box, then select **Publisher Layouts**. Select the relevant publisher layout, and make sure the actions are included under the **Mobile & Lightning Actions** section.

#### See Also

- [Lightning Experience Home Permissions and Settings](https://help.salesforce.com/s/articleView?id=admin_home_lex.htm&language=en_US)
- [Track Your Sales Performance](https://help.salesforce.com/s/articleView?id=xcloud.home_performance_chart_lex.htm&release=264.0.0&type=5 "Track your sales performance or the performance of your sales team against a customizable sales goal with the performance chart on the Home page in Lightning Experience.")