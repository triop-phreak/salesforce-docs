---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a57c87b0f0420b751141df6749b70945fbb025bfff3476cd13bc012b0b25abf
title: Process Multiple Records with Screen Flows from List Views and Related Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_flow_screen_mass_quick_action_264.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_screen_mass_quick_action_264.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7b987794376ee75045ec09aa49ff74d2b3775e1b85c212c7f9901b4b23e1df1
description: Run bulk operations without updating records individually or building complex workarounds. Configure a mass quick action on either a list view or related list to trigger a screen flow that receives the selected record IDs.
products:
  - Cross Cloud
release: "264"
---
# Process Multiple Records with Screen Flows from List Views and Related Lists

Run bulk operations without updating records individually or building complex workarounds. Configure a mass quick action on either a list view or related list to trigger a screen flow that receives the selected record IDs.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, Performance, Unlimited, and Developer editions.

**How:** From Setup, go to Object Manager and select the object where the quick action lives. You can either use an existing Flow action or create an action of type Flow in Buttons, Links, and Action. For list views, add the flow quick action in the List View Button Layout page. For related lists, add the quick action to the related list in Page Layouts.

![The properties menu for the Contacts related list in the Account object](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/automate/264_rn_automate_flow_mass_quick_action.png)

#### See Also

- [_Salesforce Help_: Mass Quick Actions](https://help.salesforce.com/s/articleView?id=platform.mass_quick_actions.htm&type=5&language=en_US)