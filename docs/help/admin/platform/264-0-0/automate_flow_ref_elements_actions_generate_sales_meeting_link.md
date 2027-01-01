---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c94e94c153649f6dd2666350744d3060a16418429a37001d75f386692a34654c
title: Generate Sales Meeting Link Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_elements_actions_generate_sales_meeting_link.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_generate_sales_meeting_link.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 685464ee36ade9f4c9b81703ee85245a2fc4b6f5e599ced8b2cf362a62ae83c6
description: Creates an inbox link action for users to schedule a meeting with a sales representative.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Generate Sales Meeting Link Action

Creates an inbox link action for users to schedule a meeting with a sales representative.

In Flow Builder, add an Action element to your flow. In the Action field, enter and select Generate Sales Meeting Link

## Set Input Values

Use values from earlier in the flow to set the inputs for creating a url to schedule a meeting.

 
| Input parameter | description |
| --- | --- |
| Attendee Emails | A list of the attendees’ email addresses, excluding the meeting owner’s address. |
| Meeting Owner ID | The ID of the Salesforce Inbox user who will own the meeting. If no ID is specified, the Meeting Owner IF defaults to the ID of the current user. |
| Metadata Target ID | Optional. The target record IF associated with a lead, contact, or person account. This ID typically belongs to an attendee. Include this field to associate the meeting with the Action Cadence Step Tracker used by the agent to engage with the target. |
| Metadata Orchestration ID | Optional. The IF of the orchestration of this action. The ID can be an Action Cadence Step Tracker or other orchestration. Include this field to associate the meeting with the Action Cadence Step Tracker used to engage with the target. |
| Shorten Meeting Link | Optional. A Boolean value that indicates whether to generate a shortened version of the meeting link. The default value is false. |

## Store Output Values

To use generate a meeting link or send messages for error handling, store them in variables.

 
| Output parameter | description |
| --- | --- |
| Error Code | API error code. |
| Error Message | Detailed error message. |
| Meeting Link | The generated meeting link for booking the meeting in the Salesforce Inbox user’s Google or Outlook calendar. |
| Short Meeting Link | Stores the shortened version of the generated meeting link. |