---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5205b842f5afcb8557a8b70c87819939c1be21b2fdfc5e1ff716e430d67e3b89
title: Lead Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_lead.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_lead.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3e0efc4dacaffe3b93de254c5d1fa865d2bfe5d8399b7128f3c8bc6db407e28
description: Use lead reports to show information about the source and status of leads, how long it takes to respond to leads, neglected leads, and the history of lead fields.
products:
  - Cross Cloud
release: "264"
---
# Lead Reports

Use lead reports to show information about the source and status of leads, how long it takes to respond to leads, neglected leads, and the history of lead fields.

## Special Features of Lead Reports

Consider the following when running lead reports:

## Standard Reports

Choose the Lead History report type to track the history of standard and custom fields on leads where field histories are set to tracked. Use this report to see tracked fields' old and new values.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_tip.png)

Tip If you have the “Create and Customize Reports” permission, you can use the View drop-down on a Lead History Report to view lead history data by My Leads, My Team's Leads, User Owned Leads, Queue Owned Leads, and All Leads.

## Tips for Lead Reports

- Limit your report view to “My team’s leads” to see leads owned by users who report to you in the role hierarchy.
- Lead reports can show all leads, both converted and unconverted. To limit your report to just unconverted leads, enter filter criteria of “Converted equals 0.”
- The Last Activity of a lead is the most recent due date of an activity on the record. The following past or future activities set this date:
    - Any event
    - Closed tasks
- You can create a report of your lead information, export that data to Excel, and then do a mass mail merge using Microsoft® Word.

## Lead Report Limitations

- You can't use filter conditions to search the results of the Old Value and New Value fields.
- You can’t use filter logic if you are filtering by Field/Event.

#### See Also

- [Limit Report Results](https://help.salesforce.com/s/articleView?id=analytics.reports_limiting.htm&release=264.0.0&type=5 "Set limits to the scope of your report to avoid processing too many records. The built-in choices for limiting your results vary according to the object you’re reporting on.")