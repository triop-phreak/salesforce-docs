---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e85e63828d0bc96690c141c6dcb1a0cf38de5567c1c66702b772ce6966fa730
title: Track Agentforce Sales Coach Usage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agents_coach_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agents_coach_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 860f22969c03c2f383cef54a3152b04d8f7020571bf083b5ecc91c998f83d5bf
description: Create a report on the Task object to track Sales Coach usage metrics.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Track Agentforce Sales Coach Usage

Create a report on the Task object to track Sales Coach usage metrics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations or Agentforce 1 Editions.</td></tr></tbody></table>

Each coaching session that a user completes, and the feedback that they get from the Sales Coach agent on an opportunity is logged as a task. The task’s subject line is Agentforce Sales Coach Feedback. To create a report, perform these steps.

1. From the Reports page, click **New Report**.
2. On the Create Report window, select the category as All.
3. In the Search Report Types box, enter Task, and then select **Tasks and Events**.
4. Click **Start Report**.
5. Add these columns and filters to the report.
    
    - Columns:
        - Date: Specifies the date that the coaching session happened
        - Subject: Specifies what type of coaching the user took
        - Related To: Specifies the related object
        - Company/Account: Specifies the associated Account
        - Assigned: User who took the coaching session
    - Filter: To make sure that the report includes only Coach-related tasks, add these values to the filter.
        - Field: Subject
        - Operator: Contains
        - Value: Agentforce Sales Coach Feedback
    - To see the number of coaching sessions each user has taken, consider grouping by Assigned. Further, to see the number of coaching sessions each user took on each opportunity, consider grouping by Opportunity.
6. Click **Run**.