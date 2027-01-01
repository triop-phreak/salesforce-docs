---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16fe162c6b9116f5c1356f5bc49a3aeeea3b8a88657944d9a8f4740bfada8647
title: Considerations for Activity 360 Reporting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/einstein_sales_activity_reporting_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.einstein_sales_activity_reporting_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f65b343169e4cf92eefa69128b83ec67febc3abb61c8f0ca4fbf67b3f88f3d5
description: Learn what to expect when you turn on Activity 360 reporting for Einstein Activity Capture (EAC).
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Activity 360 Reporting

Learn what to expect when you turn on Activity 360 reporting for Einstein Activity Capture (EAC).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note We’re reorganizing the Einstein Activity Capture documentation. We’re moving some information around, but we aren’t deleting anything.

## Activity Data Is Available in Reports After You Turn on Activity 360 Reporting

Only activity data created after Activity 360 reporting is supported for reporting and flows. Historical data isn’t available in Activity 360 reports.

Because Activity 360 reporting starts capturing data only after you enable the setting, recurring events don’t appear automatically. To report on preexisting recurring events, you can edit the recurring event or an instance of the event.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Starting in Summer ’25, Activity 360 Reporting, Activity Metrics, and Activities Analytics Dashboard aren’t available unless previously set up. Additionally, data from these reporting tools that appear in other features, including Pipeline Inspection and Einstein Conversation Insights isn’t available unless configured before Summer ’25. If you’re already using Activity 360 Reporting, Activity Metrics, Activities Analytics Dashboard, or related data, you can continue to do so until these tools are retired. To explore email data added by Einstein Activity Capture after Summer ’25, make sure you [sync email as salesforce activity](https://help.salesforce.com/s/articleView?id=sales.eac_email_activity.htm&language=en_US) and use Salesforce Activity reports. See [Considerations for Sync Email as Activity](https://help.salesforce.com/s/articleView?id=sales.eac_email_activity_considerations.htm&type=5&language=en_US) and [Einstein Activity Capture Activity 360 Reporting, Activity Metrics, Activities Dashboard Upcoming Retirement](https://help.salesforce.com/s/articleView?id=004633781&type=1&language=en_US).

## Who Can Access Data in Unified Reports?

Users with an Einstein Activity Capture permission set can view reports on unified activities. For users without an Einstein Activity Capture permission set, they can see the same records in reports only if the setting Activity Sharing with Non-Einstein Activity Capture Users is enabled.

## Record Visibility and Sharing

Unified reports follow the Einstein Activity Capture Sharing and Salesforce sharing models. The activities that a user sees on the activity timeline are consistent with the activities that they can see in these reports. Before turning on unified reports, make sure that you review the email sharing considerations.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Only activity data created after Activity 360 reporting is turned on is available in reports.

For reports where User is the primary object, such as Unified Activities grouped by users, reports respect the role hierarchy sharing model. With no role hierarchy, the user sees only their own records and activities.

A report entry with \*\*\*\*\* in the subject and description is an email that the user doesn’t have access to based on sharing settings. The data is consistent with what users see on the activity timeline, where the user sees only an envelope and the email insight but not the email details.

## Object Existence Considerations

Objects must exist before email capture for reporting. For opportunities, the opportunity contact role must already be created for emails to be linked to opportunities. Similarly for accounts, the contact has to be linked to the account. If the contact is on multiple accounts, only the primary account is used.

## Email Sharing Considerations

When you turn on Activity 360 reporting, email sharing is streamlined. The sharing option Share with Groups isn’t available on the activity timeline or as a user’s email sharing preference. After you turn on Activity 360 reporting, you can’t change the sharing policy on historical data, but you can see an email’s sharing policy on the activity timeline.

## Email on Activity Timeline

For an email to be associated with a record on activity timeline, the record must exist when the email is captured by Einstein Activity Capture. If you change the email address in the standard email field on an account, person account, lead, contact, opportunity or user record, the data continues to be associated with the original email address.

## Task Considerations

Only tasks with values in the Due Date or Completed Date field are included in the Unified Tasks object. Open tasks with no date and closed tasks with no completed date aren’t supported for reporting.

## How Are Activities Linked to Related Records?

Activities can appear multiple times within a report based on their relationships to other Salesforce records. For example, a report using the Unified Activity Relations as the third-level object in the report type shows all records that relate to an activity, such as opportunities and contacts. When an activity is linked to multiple records, an entry for the activity appears for each of the related records. To avoid multiple entries for one activity, group by Unified Activity ID or filter by a specific related record type.

An email can be associated with up to 100 related Salesforce records. If records exceed the limit, Salesforce associates the email to 100 of the records and ignores the rest.

## Unified Activities Objects Are Available Only for Reporting and Flows

Emails and insights from Einstein Activity Capture and Einstein Conversation Insights are stored on Salesforce Hyperforce and Amazon Web Services (AWS) infrastructure, not in standard Salesforce objects. As a result, the Activity 360 reporting and insights objects support standard reporting. Also, the insights objects support flows. They don’t appear in Object Manager and they aren’t supported for SOQL queries or in APIs.

## Voice and Video Call Considerations

The reporting measures for voice and video calls in Einstein Conversation Insights have limitations when trying to filter records by insight types.

- When applying filter logic between insight type fields, the OR operator isn’t supported. To run a report that shows records with specified insights only, apply a filter that uses the contains operator and enter comma-separated entries for the insight types you want to show.
- It isn’t possible to run a report that displays call records that don’t contain a specific insight.

## Eligibility for Activity 360 Reporting

If you want to use Activity 360 reporting, your org must meet these eligibility criteria.

- Have fewer than 1.5 million combined accounts, contacts, contracts, leads, and opportunities.
- Have fewer than 300 users with a connected data source.
- Have fewer than 1,500 weekly logged-in users.

To continue using Activity 360 reporting, make sure you still meet the eligibility criteria after enabling it.

## Turning Off Activity 360 Reporting

By default, you can’t turn off the setting for Activity 360 reporting after you enable it. To turn off Activity 360 reporting, contact Salesforce Customer Support.

## Other Features Powered by Activity 360

Because Activity 360 reporting unifies your activity data in one place, you also get access to a Pipeline Inspection feature that helps sales reps and managers see who’s participating in a deal. If you use automated actions, you can trigger events and flows using email insights.

#### See Also

- [Set Up Activity 360 for Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.einstein_sales_setup_activity_reporting.htm&release=264.0.0&type=5 "Get set up to use Activity 360 reporting, Pipeline Inspection deal insights, and automated actions triggered by email insights. Prepare your Salesforce org to use standard reports so that sales managers can monitor their team’s activities across all channels, such as emails, email and call insights, or manually and automatically captured tasks.")
- [Get Started with Activity 360 Reports](https://help.salesforce.com/s/articleView?id=sales.einstein_sales_activity_reporting_quick_start.htm&release=264.0.0&type=5 "Use the provided Activity 360 reports, or clone the reports to meet your business needs. Review the suggestions and tips for custom report types to help you create your own reports and dashboards.")