---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 039e08a045613c75c493036690f33450f588e4583e39ab32c3d0b04ba0e95a88
title: ConnectApi.TrackedChangeAttachment
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_TrackedChangeAttachment.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_TrackedChangeAttachment.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c59b5d468cbec9b92883bce4f66e9829de2e303f669661ab73d1316fb71eb77
description: Tracked change attachment to a feed item.
---
# ConnectApi.TrackedChangeAttachment

Tracked change attachment to a feed item.

![Important](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/images/icon_note_important.png)

#### Important

This class isn’t available in version 32.0 and later. In version 32.0 and later, [ConnectApi.TrackedChangesCapability](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_tracked_changes_capability.htm "If a feed element has this capability, it contains all changes to a record for a single tracked change event.") is used.

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| changes | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.TrackedChangeItem](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_TrackedChangeItem.htm#apex_connectapi_output_TrackedChangeItem "Tracked change item.")\> | A list of tracked changes. | 28.0–31.0 |