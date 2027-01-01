---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e8671dd2ced7754e2862ae5d7ac4aee93c94bb008c1d8cafc9dc434b9a69c2d
title: Default Page Layout for Visit Execution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_visit_default_mobile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_visit_default_mobile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a2be143625b0a42098ec83e083e53f7bab199f1e83610c09d66036817bb9e2c
description: Field reps and visitors can execute visits from both their desktop and mobile. With single clicks and easy-to-fill questionnaires, they can quickly capture metrics, record comments, and complete tasks, from a workstation between appointments or from a phone in the field.
products:
  - Automotive
release: "264"
---
# Default Page Layout for Visit Execution

Field reps and visitors can execute visits from both their desktop and mobile. With single clicks and easy-to-fill questionnaires, they can quickly capture metrics, record comments, and complete tasks, from a workstation between appointments or from a phone in the field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Salesforce doesn't ship a default desktop record page for the Field Rep or Visitor profile. To let field reps and visitors execute visits on desktop, an admin creates a Visit record page in the Lightning App Builder and assigns it to those profiles. For more details on on setting up a Visit record page, see [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US).

From the Components pane, drag these Automotive Cloud components onto the page.

- Visit Overview: Shows key visit information, such as Account Name, Planned Start Time, and Visit Priority, so reps can scan a visit at a glance.
- Visit Actions: Shows actions to start and end a visit, and an action that opens the navigation app.
- Visit Map: If addresses and maps are enabled, shows the visit location on an embedded map.
- Visit Task List: Shows the tasks related to the visit and indicates whether each task is mandatory. A progress ring next to each task changes color based on the task's status.
- Visit List: Shows in-progress and upcoming visits so reps can plan their day.

Assign the page to the Field Rep and Visitor profiles for the Lightning Experience and any apps where these users execute visits.

The default mobile Visit page layout has these predefined tabs:

## Visit List

Shows a list of in-progress and upcoming visits when the field rep starts the day. Evaluation officers can scan through the most important information, such as Account Name, Planned Start Time, and Visit Priority.

## Visit Map

If addresses and maps are enabled, shows the visit location on an embedded map.

## Visit Actions

Shows actions to start and end a visit, and an action that redirects a rep to the navigation app on the mobile device.

## Visit Task List

Shows the list of tasks related to a visit and specifies whether a task is mandatory. A progress ring beside each task changes color based on the status of a task: started, in progress, or completed.

The default mobile Task page layout has these predefined tabs:

## Details

Shows key details, such as the name of the task, task status, related context records, and whether the task is mandatory.

## Assessment Indicator Definitions

Shows the list of all assessment indicator definitions related to the task as a questionnaire.

## Expected Values and Actual Values

Shows the expected or target value for each assessment indicator definition. Has a section for reps to record actual metric values.

#### See Also

- [_Salesforce Help_: Evaluate Dealer Performance with Visits and Assessments](https://help.salesforce.com/s/articleView?id=ind.auto_visit_management_container.htm&release=264.0.0&type=5 "Plan periodic visits to your dealers and partners to increase collaboration and manage compliance. Use Visit Management capabilities to help territory and district managers in your company perform visits at dealer locations.")