---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3fdfce6be16b66d02c0cef373819717338988ea7727a722f2f9154266dc9d4f
title: Customize an Apex Action’s Standard Property Editor Header
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_flow_extend_add_custom_header_for_apex_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_extend_add_custom_header_for_apex_action.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e542ddcbee9cd6b87caaef31edcd9ab51fc8218764970331c5cf21dcb9a89a04
description: Developers can now add a custom header to their Apex action. The header guides users with context and instructions when they configure the action in Flow Builder. The header appears at the top of the property panel and provides context, instructions, or additional information to improve the configuration experience.
products:
  - Cross Cloud
release: "262"
---
# Customize an Apex Action’s Standard Property Editor Header

Developers can now add a custom header to their Apex action. The header guides users with context and instructions when they configure the action in Flow Builder. The header appears at the top of the property panel and provides context, instructions, or additional information to improve the configuration experience.

**Where:** This change applies to Lightning Experience and Salesforce Classic. It’s available in Enterprise, Performance, Unlimited, and Developer editions.

**How:** Developers use the `CustomHeaderLwcName` attribute in the InvocableActionExtension metadata file to reference a Lightning web component:

```
<targets>
  <targetType>ActionDefinition</targetType>
  <targetName>MyAction</targetName> <!-- Replace with the Apex action name -->
  <attributes>
    <key>CustomHeaderLwcName</key>
    <dataType>String</dataType>
    <value>c-my-custom-header</value> <!-- Replace with the Lightning web component name -->
  </attributes>
</targets>
```

When an action element in a flow references the Apex action, the custom header appears at the top of the standard property editor. The header shows the custom component’s content before the input parameters.