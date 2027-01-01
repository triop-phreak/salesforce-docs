---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77851beda7151163af3d877fb254b5dcf99b05759cdfab898b03551542ed1df8
title: Screen Flow Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_flow_builder_screen_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_screen_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d4b393593b0a9add2ca9b7547ea9726f00269ebac2d8f71c10a388e20a89917
description: Process multiple records at once by running a screen flow from a mass quick action on a list view or related list. Capture time values with the new Time screen component. Reference reactive formulas in conditional visibility rules on flow screens.
products:
  - Cross Cloud
release: "264"
---
# Screen Flow Updates

Process multiple records at once by running a screen flow from a mass quick action on a list view or related list. Capture time values with the new Time screen component. Reference reactive formulas in conditional visibility rules on flow screens.

- **[Process Multiple Records with Screen Flows from List Views and Related Lists](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_screen_mass_quick_action_264.htm&release=264.0.0&type=5)**  
    Run bulk operations without updating records individually or building complex workarounds. Configure a mass quick action on either a list view or related list to trigger a screen flow that receives the selected record IDs.
- **[Capture Time Values with the Time Component](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_screens_time_component_264.htm&release=264.0.0&type=5)**  
    Use the Time component in a flow so your users can schedule service appointments, book reservations, and other scheduling needs. You can then use the component's output to update records or perform other tasks within the flow.
- **[Evaluate Conditional Visibility Rules with Reactive Formulas](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_screen_reactive_formulas_visibility_264.htm&release=264.0.0&type=5)**  
    Reference reactive formulas directly in conditional visibility rules for flow screens. Reactive formulas evaluate correctly in flow screen conditional visibility rules, so you can build more responsive screen experiences. Previously, conditional visibility didn't support referencing formulas that included components on the same screen.