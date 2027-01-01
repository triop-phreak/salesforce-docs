---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d33bc6fcbebc6067b5f282dae1af52b1ab591a88f4ddff24ca61218787a1007
title: Set Up Einstein Activity Capture for Sales Cloud Einstein
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/einstein_sales_setup_enable_aac.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.einstein_sales_setup_enable_aac.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b7c6e4c436d4e348f1029d66475436581d9ce578de7333ca0f44161cc91378c
description: Set up Einstein Activity Capture so that emails and events are automatically associated with related Salesforce records. Sales reps must connect their email and calendar to Salesforce.
products:
  - Sales Cloud
  - Cross Cloud
release: "264"
---
# Set Up Einstein Activity Capture for Sales Cloud Einstein

Set up Einstein Activity Capture so that emails and events are automatically associated with related Salesforce records. Sales reps must connect their email and calendar to Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard, which is available in Sales Cloud in <strong>Starter</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud Einstein, which is available in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Enterprise</strong> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Inbox in Sales Cloud, which is included in <strong>Starter</strong>, <strong>Performance</strong> and <strong>Unlimited</strong> Editions and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Inbox is also available for an extra cost in Service Cloud and Lightning Platform.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement in Sales Cloud, which is included in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service Cloud and Lightning Platform.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6782e107">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6782e107 ">To enable Einstein Activity Capture:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6782e107 ">Customize Application and Modify All Data</td>
          </tr>
        </tbody>
      </table>

The steps for setting up Einstein Activity Capture are the same regardless of which license you use to access Einstein Activity Capture. You give Sales Cloud Einstein users access to Einstein Activity Capture when you assign the Sales Cloud Einstein permission set to them. After you turn on Einstein Activity Capture, Salesforce asks assigned Sales Cloud Einstein users to connect their email account to Salesforce. It takes up to 24 hours for their emails and events to be initially added to Salesforce.

#### See Also

- [Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.einstein_sales_aac.htm&type=5&language=en_US)
- [Admin Setup for Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_configure.htm&type=5&language=en_US)
- [Select Who Can Use Sales Cloud Einstein](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_setup_select_users.htm&release=264.0.0&type=5 "The Sales Cloud Einstein Included and Sales Cloud Included Bundle standard permission sets include the permissions for Sales Cloud Einstein features. The permission sets also include some CRM Analytics features, such as dashboards and the ability to analyze your report data using Einstein Discovery for Reports. Assign a permission set to users.")