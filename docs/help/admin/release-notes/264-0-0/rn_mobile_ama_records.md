---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8342560c5ee684ca6d9269d4998aec363b42b2c82c135e774cffe43809eb97e0
title: View and Edit Full Records from Your Agentic Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mobile_ama_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mobile_ama_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63abfabf6e7179aef57c85452183e397097a7f306b823e64f8b1951e2d9d12b7
description: Give your users full record access without leaving your custom app. Add a Navigate action to any row or component in App Designer, and users with the right permissions can view or edit a record right from a custom list or screen.
products:
  - Cross Cloud
release: "264"
---
# View and Edit Full Records from Your Agentic Mobile App

Give your users full record access without leaving your custom app. Add a Navigate action to any row or component in App Designer, and users with the right permissions can view or edit a record right from a custom list or screen.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 add-on licenses.

**When:** This change is available starting December 2026.

**Who:** App builders need access to App Designer to add the Navigate action. Users need the appropriate object and field-level permissions to view or edit the record.

**How:** In App Designer, select a component such as a row, add a click action, and set the action type to **Navigate**. Select **Record View / Edit** as the navigation target, enter the object API name, and bind **Record ID** to the current row's ID. Preview the app to confirm the right record opens, then save and publish.

#### See Also

- [_Salesforce Help_: View and Edit Full Records from Your Agentic Mobile App](https://help.salesforce.com/s/articleView?id=xcloud.mobile_ama_records.htm&language=en_US)