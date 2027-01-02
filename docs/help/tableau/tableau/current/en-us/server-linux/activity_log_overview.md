---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 25400bd510a8ea99b06aa46f84bf003ec63c3f8c4fc64ffc4126cc33c1a92e23
title: Activity Log
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/activity_log_overview.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 755cb4869f51c89ad731e57b6b662684065f1a1b2e92a07c608c3554c57e7a9d
description: Overview of Activity Log tenant and site events used to audit Tableau Cloud activity, with retention details.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Activity Log

If you have Tableau Server with Advanced Management, Activity Log files are automatically recorded for detailed analysis and auditing.

Use these logs to:

- **View and analyze event data:** Access detailed event data for Tableau Server, capturing compliance information and tracking activities across your sites. All events include a timestamp and the ID of the actor, and if relevant, the ID of the affected content.
- **Audit permissions changes:** Track and audit permissions changes, such as adding or removing users from a group, moving content between projects, and explicitly changing content permissions. This is essential for implementing robust controls for compliance purposes.
- **Supplement Admin Views:** Enhance the information provided by Admin Views to track site activity and usage metrics. You can integrate Activity Log data with monitoring tools, such as Splunk or Amazon EventBridge to query log fields and answer questions like the last 10 actions taken by a user, who last performed an event on content, and what the last action on content was.

## Accessing Activity Log events

Activity Log events are stored in the `vizportal` and `vizqlserver` folders on the local hard drive. By default, the folders are located at `/var/opt/tableau/tableau_server/data/tabsvc/logs/`. Within each directory, you'll find files named `<process name>-cepp-canonical-events_*.log` that record events and operations for your deployment.

For a full list of Activity Log events, see [Activity Log Site Event Type Reference](https://help.tableau.com/current/server-linux/en-us/activity_log_schema.htm).

## Other articles in this section