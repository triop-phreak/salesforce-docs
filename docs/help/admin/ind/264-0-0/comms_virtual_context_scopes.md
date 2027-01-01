---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e866ce8a4aa21ed33eccbe6262e654f18257047c33f6059bdc0ac5219ddc90fc
title: Virtual Context Scopes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_virtual_context_scopes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_virtual_context_scopes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7360c3f05a5da08cbff9b98dc44a1bee1766c31eab044e893bc698f20bcb648d
description: Starting in Summer '18, virtual context scopes enable you to create context mappings to virtual objects. Virtual context scopes and virtual objects enable you evaluate data entered by the user at run time that is stored only in memory, such as pricing adjustment data. The Summer '18 release contains one supported virtual object, AdjustmentData, that is used for context rules for pricing adjustments.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Virtual Context Scopes

Starting in Summer '18, virtual context scopes enable you to create context mappings to virtual objects. Virtual context scopes and virtual objects enable you evaluate data entered by the user at run time that is stored only in memory, such as pricing adjustment data. The Summer '18 release contains one supported virtual object, AdjustmentData, that is used for context rules for pricing adjustments.

**Virtual Context Scopes**

![To create a virtual context scope, go to General Properties and set the Scope Type property to Virtual.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/adjustment_data_virtual_scope.jpg)

The entity for a virtual context scope is the virtual object name. There are no entity paths used for virtual context scopes.

See also [Qualification Rules for Pricing Adjustments](https://help.salesforce.com/s/articleView?id=ind.comms_qualification_rules_for_pricing_adjustments__contextual_adjustments_.htm&release=264.0.0&type=5 "To control the conditions in which a user can apply a manual pricing adjustment, you can use qualification context rules, starting in Summer '18. This feature is also known as contextual adjustments. You can also evaluate other data, such as the originating channel field on the order. Starting in the Fall '18 release, you can define maximum adjustment amounts or percentages, and also create pricing adjustment rules for specific products. Or you can disable pricing adjustments altogether.").