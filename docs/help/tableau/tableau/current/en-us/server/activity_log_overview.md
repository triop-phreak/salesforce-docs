---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 550775294518c8316062376e58dc9c98f22a71adbfb6a5604c8b97f481f54416
title: Activity Log
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/activity_log_overview.md
canonical_url: https://help.tableau.com/current/server/en-us/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 88e14b52e2f8c25e1bdbc579b2e68b2ded529606751e6f4f94ce97f90144e1a4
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

Activity Log events are stored in the `vizportal` and `vizqlserver` folders on the local hard drive. By default, the folders are located at `%PROGRAMDATA%\Tableau\Tableau Server\data\tabsvc\logs\`. Within each directory, you'll find files named `<process name>-cepp-canonical-events_*.log` that record events and operations for your deployment.

For a full list of Activity Log events, see [Activity Log Site Event Type Reference](https://help.tableau.com/current/server/en-us/activity_log_schema.htm).

## Other articles in this section