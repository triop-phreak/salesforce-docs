---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b603042dbfc67a95c92b97430865a4d37437456f816a5e1d792cdcf3aefe82d
title: Manage Schedules with Scheduling Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_workforce_mgmt_scheduling_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_scheduling_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed24be969ed6b479bbb69a1de7ae80f9202540b16514c2b517052785cda65fb7
description: Use natural-language requests to view shift details, create absences, find candidates to cover shifts, or reassign shifts. The Worker Shift Agent provides your shift information for a requested time period. The Scheduling Agent provides shift information for a requested worker, creates absences, finds candidates to cover a shift, and reassigns shifts to a requested worker.
products:
  - Cross Cloud
release: "264"
---
# Manage Schedules with Scheduling Agent

Use natural-language requests to view shift details, create absences, find candidates to cover shifts, or reassign shifts. The Worker Shift Agent provides your shift information for a requested time period. The Scheduling Agent provides shift information for a requested worker, creates absences, finds candidates to cover a shift, and reassigns shifts to a requested worker.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions. Workforce Management is available for an additional cost as an add-on license.

**Who:** Users with access to the General Agent, granted through Agent Access in a permission set or user profile, can use Worker Shift Agent and Scheduling Agent to manage their schedules.

**How:**For the Worker Shift Agent, enter a natural-language request to view your shifts for a specific time period. The agent returns your shift details or notifies you if your user doesn't have an associated worker record.

For the Scheduling Agent, enter a natural-language request to get shift information for a worker, create an absence, find candidates to cover a shift, or reassign a shift. The agent prompts you for confirmation or asks for additional details if multiple shifts match your request.