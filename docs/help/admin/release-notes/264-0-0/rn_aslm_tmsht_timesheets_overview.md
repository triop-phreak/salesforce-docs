---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2415f2ad627f47540f5e08ce74843eb1e6a503611925bacaaf05a948eb01e6aa
title: Timesheets and Labor Cost Optimization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_aslm_tmsht_timesheets_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_aslm_tmsht_timesheets_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 203e87278b66bc287f715e0a7188bd1c30a327138fca155958258868071b5b84
description: Improve timesheet accuracy with flexible timesheet entry. Your crew leads can create timesheets with different date ranges, instead of entering one date at a time. Exclude the conflicting dates while creating a timesheet, and admins control the visibility of entry fields to match operational needs.
products:
  - Cross Cloud
release: "264"
---
# Timesheets and Labor Cost Optimization

Improve timesheet accuracy with flexible timesheet entry. Your crew leads can create timesheets with different date ranges, instead of entering one date at a time. Exclude the conflicting dates while creating a timesheet, and admins control the visibility of entry fields to match operational needs.

- **[Tailor Vehicle Selection Options by Service Resource Profile for Flexible Timesheet Entry](https://help.salesforce.com/s/articleView?id=release-notes.rn_aslm_tmsht_timesheets_vehicle_selection_options.htm&release=264.0.0&type=5)**  
    Set up vehicle selection so that your field service Service Resources can use either vehicle, vehicle definition, or asset architecture based on their user profile. Assign vehicle, vehicle definition, or asset options to specific profiles, so each Service Resource sees only the fields relevant to their work when creating timesheets on mobile devices. Your Service Resources can then associate the vehicle with a timesheet to allocate time to the vehicle's usage.
- **[Create Timesheets for a Crew Across a Date Range](https://help.salesforce.com/s/articleView?id=release-notes.rn_aslm_tmsht_timesheets_create_across_date_range.htm&release=264.0.0&type=5)**  
    Crew leads can create timesheets for multiple crew members over a range of dates in a single action, instead of entering one date at a time. Timesheets are generated in the background, and the crew lead receives a notification when the job finishes. Your crew leads can manage time entries by creating bulk timesheets for up to 50 members in one request, spanning 35 days in the past or future. Crew leads can also view their last three requests directly on the landing page.
- **[Resolve Date Conflicts When Creating Timesheets Across a Date Range](https://help.salesforce.com/s/articleView?id=release-notes.rn_aslm_tmsht_timesheets_resolve_date_conflicts.htm&release=264.0.0&type=5)**  
    When you create timesheets for a date range and some dates already have a timesheet, exclude just the conflicting dates and create the timesheet with the remaining dates. Lists the exact conflicting dates, and reverts the exclusion if you change your mind. Previously, a date conflict blocked timesheet creation until you manually adjusted the range.
- **[Control Timesheet Entry Item Field Visibility](https://help.salesforce.com/s/articleView?id=release-notes.rn_aslm_tmsht_timesheets_control_field_visibility.htm&release=264.0.0&type=5)**  
    Align the Timesheets app with your operational needs by controlling the available fields for timesheet entry items. Configure specific fields to appear when a technician creates or edits a timesheet entry item.
- **[Set Up Timesheets with an AI Agent](https://help.salesforce.com/s/articleView?id=release-notes.rn_aslm_tmsht_set_up_timesheets_with_an_ai_agent.htm&release=264.0.0&type=5)**  
    Configure timesheets and labor cost optimization in your Energy & Utilities org by using generative AI coding agents. Direct your AI coding agent, such as Claude Code or Agentforce Vibes, to enable settings, assign permission sets, and configure the Field Service mobile app. This automated path replaces manual, multi-page setup tasks so that you can verify your configuration’s end state instantly.