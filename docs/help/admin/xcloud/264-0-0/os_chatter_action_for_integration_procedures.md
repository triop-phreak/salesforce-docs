---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52ea38ea171af2c651a83ccc39614dbe0f774c5fbff46d0a0cd0153fc7843093
title: Chatter Action for Integration Procedures (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_chatter_action_for_integration_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_chatter_action_for_integration_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19894f952d8e69dff484964665aa01a0ed89689a970486ca7cc66a09411dec47
description: For the managed package runtime, the Chatter Action creates a Chatter post and sends it to a Chatter feed.
products:
  - Omnistudio
release: "264"
---
# Chatter Action for Integration Procedures (Managed Package)

For the managed package runtime, the Chatter Action creates a Chatter post and sends it to a Chatter feed.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note Beginning in Summer ’26, Chatter is turned off by default in all new orgs. For any features in these orgs that require access to Chatter functionality or the Chatter APIs, turn on Chatter by going to **Setup** | **Chatter Settings** and selecting **Enable**. For details, see [Chatter Is Turned Off by Default in New Orgs Beginning in Summer ’26](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_default_off.htm&type=5&language=en_US).

- **[Chatter Action Properties for Integration Procedures (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_chatter_action_properties_for_integration_procedures.htm&release=264.0.0&type=5)**  
    For the managed package runtime, these properties are unique to or function in a unique manner in Chatter Actions. All properties except **Markup Type** support merge fields. The Chatter Action creates a Chatter post and sends it to a Chatter feed.
- **[Find the Id of a Community (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_find_the_id_of_a_community.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to find the Id of a community, you must run a query in the Developer Console.
- **[Workflow for Chatter Action Example (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_for_chatter_action_example.htm&release=264.0.0&type=5)**  
    For the managed package runtime, an Integration Procedure sends a Chatter post to a user. This post includes text, an image, and mentions of two other users.