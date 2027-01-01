---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b238a77044423c9facd41e70680dd1c0770432a0c2bb2c8688ce69e999005473
title: PlatformActionTypeEnum Enum
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_enum_Metadata_PlatformActionTypeEnum.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_Metadata_PlatformActionTypeEnum.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0e2aa7fddeeb1da37c0c1159a38ba7e9b6dd405d9fea9517ff24c5cae1b7141
description: The type of action for a PlatformActionListItem.
---
# PlatformActionTypeEnum Enum

The type of action for a PlatformActionListItem.

## Enum Values

The following are the values of the Metadata.PlatformActionTypeEnum enum.

| Value | Description |
| --- | --- |
| ActionLink | An indicator on a feed element that targets an API, a web page, or a file, represented by a button in the Salesforce Chatter feed UI. |
| CustomButton | When clicked, opens a URL or a Visualforce page in a window or executes JavaScript. |
| InvocableAction | An invocable action such as posting to Chatter. |
| ProductivityAction | Productivity actions are predefined by Salesforce and are attached to a limited set of objects. You can’t edit or delete productivity actions. |
| QuickAction | A global or object-specific action. |
| StandardButton | A predefined Salesforce button such as New, Edit, and Delete. |