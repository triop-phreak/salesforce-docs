---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b261c588cef265bb2d2b8d47a418fa89556ae1dbea6a1943a589b1cf3ea2aa8f
title: Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/publisheractions/apex-quickaction.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-quickaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9ffb33534cb02c9006e9a5b4f25ad5ac2d4e0952e8cbeafb237a7d8e0be2689
products:
  - Salesforce Platform
---

# Actions

Create quick actions, and add them to your Salesforce Classic home page, to the Chatter tab, to Chatter groups, and to record detail pages. Choose from standard quick actions, such as create and update actions, or create custom actions based on your company’s needs.

- _Create actions_ let users create records—like New Contact, New Opportunity, and New Lead.
- _Custom actions_ invoke Lightning components, flows, Visualforce pages, or canvas apps with functionality that you define.Use a Visualforce page, Lightning component, or a canvas app to create global custom actions for tasks that don’t require users to use records that have a relationship to a specific object. Object-specific custom actions invoke Lightning components, flows, Visualforce pages, or canvas apps that let users interact with or create records that have a relationship to an object record.

For create, Log a Call, and custom actions, you can create either object-specific actions or global actions. Update actions must be object-specific.

For more information on actions, see the online help.

**See Also**

- [_Apex Reference Guide_: QuickAction Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_system_quickaction.htm)
- [_Apex Reference Guide_: QuickActionRequest Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_quickaction_quickactionrequest.htm)
- [_Apex Reference Guide_: QuickActionResult Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_quickaction_quickactionresult.htm)
- [_Apex Reference Guide_: DescribeQuickActionResult Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_quickaction_describequickactionresult.htm)
- [_Apex Reference Guide_: DescribeQuickActionDefaultValue Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_quickaction_describequickactiondefaultvalue.htm)
- [_Apex Reference Guide_: DescribeLayoutSection Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_quickaction_describelayoutsection.htm)
- [_Apex Reference Guide_: DescribeLayoutRow Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_quickaction_describelayoutrow.htm)
- [_Apex Reference Guide_: DescribeLayoutItem Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_quickaction_describelayoutitem.htm)
- [_Apex Reference Guide_: DescribeLayoutComponent Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_quickaction_describelayoutcomponent.htm)
- [_Apex Reference Guide_: DescribeAvailableQuickActionResult Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_quickaction_describeavailablequickactionresult.htm)
