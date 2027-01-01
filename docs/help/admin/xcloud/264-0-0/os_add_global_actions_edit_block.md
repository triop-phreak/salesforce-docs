---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1174ab52d9320bc22a57686315a06eee0d5efa55e5ebb958470a71bfc8d400d4
title: Adding Global Actions (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_add_global_actions_edit_block.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_add_global_actions_edit_block.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60d9862ccf835b01b4f8cd5e59c2abc332b55d33958f8b9da12862da763a588e
description: For the managed package runtime, run Actions on the entire JSON for the Edit Block by adding global actions. Global actions display outside of the Edit Block entries.
products:
  - Omnistudio
release: "264"
---
# Adding Global Actions (Managed Package)

For the managed package runtime, run Actions on the entire JSON for the Edit Block by adding global actions. Global actions display outside of the Edit Block entries.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To add a Global Action:

1. Add an Action into the Edit Block.
2. Name the element and append Global onto the Element Name. For example, to make an action with the element name DeleteUsers a global Action, the Element Name must be DeleteUsersGlobal.
3. Add a label to the Action.
4. Configure the Action.