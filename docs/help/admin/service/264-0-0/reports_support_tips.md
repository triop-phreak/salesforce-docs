---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f84c4e8edd707a6653c53bf24ebfcdf9af8f006aa725bafb297b9ac4835c3f2
title: Tips for Effective Support Reporting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/reports_support_tips.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.reports_support_tips.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2623e4ac12aeeff4fcd10916c874a42d4f82e13c357d83c3bf55e10e1ce29ab
description: You can get a lot of useful information out of your cases and solutions data if you keep a few tips and best practices in mind.
products:
  - Service Cloud
release: "264"
---
# Tips for Effective Support Reporting

You can get a lot of useful information out of your cases and solutions data if you keep a few tips and best practices in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

- When reporting on cases, add the Parent Case Number field to your report. This field indicates if a case is associated with a parent case.
- When reporting on first-call resolution of cases, add the Closed When Created field to your report. This field indicates cases that were closed by support reps via the **Save & Close** button during the creation of the case.
- You can create a case report containing contact email addresses, export that data to Excel, and then do a mass mail merge using Microsoft Word.

## Standard Report Types

- Choose the Translated Solutions report to summarize the translated solutions associated with each master solution.
- Choose the Contact Role report to show all cases with their associated contact roles.
- Choose the Cases with Articles report to see the articles attached to cases. This report is only available if Salesforce Knowledge is enabled.
    
    The report displays articles even if they're not marked as available for the internal app channel.

## Custom Report Types

- You can create a custom report to view a list of cases with milestones by choosing the Cases with Milestones report type. This report type is only available if entitlements is enabled.
- Choose the Case History and Solution History report types to track the history of standard and custom fields on cases and solutions where field histories are set up for tracking. Use these reports to see tracked fields' old and new values. You can't use filter conditions to search the results of the Old Value and New Value fields.
- You can create a custom report to view a list of both inbound and outbound emails by case by choosing the Cases and Emails report type. This type of report is only available to organizations with Email-to-Case or On-Demand Email-to-Case enabled.
- You can run case lifecycle reports to view the results of the Range field, which indicates the length of time since the case last changed status or owner. Each time the status or owner changes, the counter begins again at zero.

## Cases in Portals

If you have enabled the Self-Service portal, you can run reports to track usage of your Self-Service portal.

- When reporting on case comments, use the Public Case Commented field to indicate if the comment is private or public. Public comments are indicated with a check mark. To limit report results to public comments, customize the report and add a field filter where Public Case Commented equals True. Likewise, the filter Public Case Commented equals 0 yields only private case comments.
- Choose the Closed by Self-Service User field to report on how many cases have been closed by users via suggested solutions on the Self-Service portal.

## Solution Categories

Create a custom report that sorts solutions by category. Select the Category Name field to display the solution’s category and the Parent Category Name field to display the category directly above the solution’s category.

- If you restrict your report to solutions in a particular category, the report includes only solutions that are directly associated with that category. It does not include solutions in subcategories of the specified category.
- To report on uncategorized solutions, use the advanced report filters. Choose the Category Name field and the “equals” operator, and leave the third field blank.

## Team Members

- You can report on case teams in which you are a member. After you run a case report, select My case team's cases from the Show drop-down.
- Owner Role for case reports is defined differently than for other objects. For most objects, Owner Role is defined in the Role Name as displayed on reports field on the user’s role. Cases uses the Label field instead.
- You can limit any case report to cases owned by users or cases in queues. Choose User Owned Cases or Queue Owned Cases from the View drop-down at the top of a case report.