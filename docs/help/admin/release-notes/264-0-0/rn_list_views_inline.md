---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26efdd75bc80c8e49ef780e00376fab205f5b90e06647bf6915f4cfc6bf9b0a5
title: Make Inline Editing in List Views More Flexible
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_list_views_inline.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_list_views_inline.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6117b341d5cd755e4e518b809eece8f55dd142abb8951033458f7f14fd28636
description: Two User Interface Settings give you more control over how users make inline edits in list views. Users can make inline edits to any field that they have edit access to, whether the field is included in the page layout or not. You can also allow inline editing in list views that contain multiple record types. Without these settings, page layout restrictions apply and inline editing is unavailable when a list view contains records of more than one type.
products:
  - Cross Cloud
release: "264"
---
# Make Inline Editing in List Views More Flexible

Two User Interface Settings give you more control over how users make inline edits in list views. Users can make inline edits to any field that they have edit access to, whether the field is included in the page layout or not. You can also allow inline editing in list views that contain multiple record types. Without these settings, page layout restrictions apply and inline editing is unavailable when a list view contains records of more than one type.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, Performance, Unlimited, and Developer editions. Inline editing list views with multiple record types applies to list views rendered with Lightning Web Components (LWC).

**How:** From Setup, use the Quick Find box to find and select **User Interface Settings**. So that users can edit any field they have edit access to, regardless of page layout restrictions, select **Remove list view inline edit dependencies on page layout**. So that users can inline edit when a list view contains records of more than one record type, select **Make inline edits in list views with multiple record types**. Both settings are optional and off by default.

#### See Also

- [_Salesforce Help_: Update Records Inline from a List View in Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.customviews_edit_inline_listview_lex.htm&language=en_US)