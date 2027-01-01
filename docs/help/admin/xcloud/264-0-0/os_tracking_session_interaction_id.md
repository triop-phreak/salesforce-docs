---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29fcb6b782f0c810ee238db38299f271f5a07b66f523adf0019c75853c48ce8a
title: Tracking Session Interaction Id (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_tracking_session_interaction_id.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_tracking_session_interaction_id.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b768d0f834e7e345328914eb4895debeab6757b8318fdba2e0e67b407e9d22bf
description: For the managed package runtime, to associate all the events tracked for a single session, the tracking system logs an Interaction Id that is unique for the session. To provide this Id from an Omniscript or Integration Procedure, add a key/value pair to the Tracking Custom Data field in the Configuration section.
products:
  - Omnistudio
release: "264"
---
# Tracking Session Interaction Id (Managed Package)

For the managed package runtime, to associate all the events tracked for a single session, the tracking system logs an Interaction Id that is unique for the session. To provide this Id from an Omniscript or Integration Procedure, add a key/value pair to the Tracking Custom Data field in the Configuration section.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

For example:

`CustomerInteractionId: %InteractionId%`

To provide the Interaction Id in a REST call, specify it as a parameter:

```
/apex/DFOmniScriptUniversalPageConsole?id={0}&OmniScriptType=PolicyServicing&OmniScriptSubType=PaymentExtension&OmniScriptLang=English&scriptMode=vertical&layout=lightning&ContextId={0}&InteractionId={1}&Role={2}
```