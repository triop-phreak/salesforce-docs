---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f94d2638fcd612338dc14955ff374a587064229fdba8f325c7c55a7e6bba8929
title: Turn On Sales Engagement Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_setup_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_setup_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cec1370a4b5cc22b7b7b8e26c9f1963c162fbf84dad45f58a90f9770060874de
description: Turn on Sales Engagement and configure features in Setup.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Turn On Sales Engagement Features

Turn on Sales Engagement and configure features in Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d170833e80">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d170833e80 ">To set up Sales Engagement:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d170833e80 ">Customize Application AND Modify All Data</td>

          </tr>
        </tbody>
      </table>

Turning on and using Sales Engagement in Government Cloud and Government Cloud Plus organizations can send data outside the authorization boundary. For more information, please contact your account executive.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Set some Sales-related features through Sales Engagement.

1. From Setup, enter Sales Engagement in the Quick Find box, and then select **Sales Engagement Settings**.
2. Click the **Automate** tab.
3. To turn on Sales Engagement, click the toggle.
    
    Turning on Sales Engagement automatically enables these features.
    
    - Enhanced Email. In the Cadence Settings section of the Automate tab, this setting lets users relate emails to other records, add custom fields to emails, use triggers with emails, modify email layouts, and manage emails with the Salesforce API. You also get an improved email detail page that shows emails in their original format.
    - Email Tracking. In the Cadence Settings section of the Automate tab, this setting allows tracking of email opens, link clicks, and replies.
    - Einstein Activity Capture. In the Guide tab, this setting lets you keep data between Salesforce and your email and calendar applications in sync, including emails, events, and contacts.
    - Automated Email. In the Cadence Settings section of the Automate tab, this setting lets cadence creators include email steps that send the email automatically by using a template.
    - Use LinkedIn Sales Navigator with Cadences. In the Cadence Settings section of the Automate tab, this setting lets sales managers add LinkedIn InMail and Connection Request steps to cadences. You must also have the native integration of LinkedIn Sales Navigator enabled.
    - Skip Weekends. In the Cadence Settings section of the Automate tab, this setting assigns cadence tasks to reps on weekdays only. Calls, emails, and custom steps aren’t assigned on Saturday or Sunday. When Skip Weekends is turned on, the wait steps in cadences don't complete on the weekends. Action steps that follow a wait step, including auto emails, don't come due until after the weekend.
    - Allow Email Template and Call Script Variant Testing in Cadences. In the Cadence Settings section of the Automate tab, this setting lets sales managers try different versions of an email template or call script on a single cadence step. On cadence records, they can compare the engagement results of each variant.
    - Change Cadence Target Assignees. In the Cadence Settings section of the Automate tab, this setting lets users update who is assigned to work a target through a cadence. To prevent this feature from being available to all Sales Engagement users, you can optionally turn on Limit Who Can Change Target Assignees. Then assign the Change Cadence Target Assignees permission to the users who need it.
    - Relate Opportunities to Cadences. In the Cadence Settings section of the Automate tab, this setting lets your sales team associate opportunities with cadence targets so they can track which opportunities result from each cadence.
    - Assign Targets to Multiple Cadences. In the Cadence Settings section of the Automate tab, this setting lets users add the same target to up to five cadences. If you turn off this feature, existing targets remain in their cadences, but you can’t add new targets to more than one cadence. The Total Cadences field on lead, contact, and person account list views shows how many cadences each prospect is assigned to.
4. From Setup, enter Sales Engagement in the Quick Find box, and then select **Automated Actions**.
    
    To let your sales team build their own processes to manage cadence targets that they own with simple if-this-then-that logic, turn on **Allow users to create automated actions**. Then adjust Sharing settings and permissions to let users and managers create automated actions.

You can turn off optional features after enabling Sales Engagement. We recommend keeping them on to get the most out of the product.

These Sales Engagement features aren’t enabled by default. Turn them on if they're appropriate to your business.

- User Cadence Assignment Availability. In the Cadence Settings section of the Automate tab, this setting lets Sales Engagement users choose when cadence tasks are assigned to them and they appear in their To Do List and Work Queue. By setting their availability, users have more control over their work and can prevent cadence tasks from becoming overdue during times when they don’t plan to work on cadences. Cadence step tasks for targets they own are only added during those hours. Tell users to add their available hours in the Operating Hours section of their user profile. By default, tasks are assigned between 9 AM and 5 PM.
- Always show Salesforce Log a Call Window. In the Cadence Call Settings section of the Call tab, this setting makes the Salesforce version of the Log a Call window appear at the start of each call, even if you use a third-party CTI solution. If you prefer to use the Log a Call window from your CTI solution, don’t turn on this setting.
- Log Tasks from LinkedIn Steps. In the Cadence Settings section of the Automate tab, this setting lets Salesforce log tasks from LinkedIn cadence steps. This setting is recommended unless you use Activity Write Back from LinkedIn to log LinkedIn tasks. Because cadence steps appear as proxy tasks in the Activity Timeline, LinkedIn steps still appear in the Timeline when this setting is turned off.

#### See Also

- [Use Enhanced Email for More Email Functionality](https://help.salesforce.com/s/articleView?id=sales.emailadmin_enhanced_email_overview.htm&release=264.0.0&type=5 "Enhanced Email gives you and your users a ton of email functionality to better drive your business processes, including the ability to relate emails to other records, add custom fields to emails, use triggers with emails, modify the email layout, and manage emails using the Salesforce API. You also get a new and improved email detail page that shows emails in their original format.")