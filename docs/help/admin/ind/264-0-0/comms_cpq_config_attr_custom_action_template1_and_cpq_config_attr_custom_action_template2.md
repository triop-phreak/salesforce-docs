---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 011a93cd41247b3974400d1cde9ea933e247aee4c5cd7e4ca3c87a36bd34b138
title: cpq-config-attr-custom-action-template1 and cpq-config-attr-custom-action-template2
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_cpq_config_attr_custom_action_template1_and_cpq_config_attr_custom_action_template2.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_cpq_config_attr_custom_action_template1_and_cpq_config_attr_custom_action_template2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db38980a8fcad4e37456e1662ff1bff3391f165bc0a3f3cd46b2023f5c1c7283
description: The cpq-config-attr-custom-action-template1 and cpq-config-attr-custom-action-template 2 templates support custom actions in the Industries Cart information panel. Specifically, these templates add a lookup field for a phone number.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# cpq-config-attr-custom-action-template1 and cpq-config-attr-custom-action-template2

The cpq-config-attr-custom-action-template1 and cpq-config-attr-custom-action-template 2 templates support custom actions in the Industries Cart information panel. Specifically, these templates add a lookup field for a phone number.

In ​Salesforce Industries Communications, Media, and Energy Summer '18, cpq-config-attr-custom-action-template1 and cpq-config-attr-custom-action-template2 have been changed to use the namespace prefixed `c__CustomActionThirdPartyTest` instead of `CustomActionThirdPartyTest`.

**Template Type**

Cards

**Code**

HTML, CSS/SCSS

**Image**

![A text field is labeled {{field.label}}. Below it are Auto-Generate and Reset buttons.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/templates_cpqconfigattrcustomactiontemplate01.jpg)

**Upgrade from Vlocity CME Winter '18 to Vlocity CME Summer '18**

When upgrading from ​Salesforce Industries Communications, Media, and Energy Winter '18 to ​Salesforce Industries Communications, Media, and Energy Summer '18, you must make the following changes to the JavaScript in the Card Designer.

**cpq-config-attr-custom-action-template1**

```
modalScope.customActionIframeSrc = '/apex/CustomActionThirdPartyTest?targetOrigin=' + targetOrigin + '&messageType=' + messageType + '&attributeId=' + attributeId;
```

In CME Summer '18, replace the JavaScript above with the following JavaScript:

```
modalScope.customActionIframeSrc = '/apex/c__CustomActionThirdPartyTest?targetOrigin=' + targetOrigin + '&messageType=' + messageType + '&attributeId=' + attributeId;"
```

**cpq-config-attr-custom-action-template12**

```
modalScope.customActionIframeSrc = '/apex/CustomActionThirdPartyTest?targetOrigin=' + targetOrigin + '&messageType=' + messageType + '&attributeId=' + attributeId;
```

In CME Summer '18, replace the JavaScript above with the following JavaScript:

```
modalScope.customActionIframeSrc = '/apex/c__CustomActionThirdPartyTest?targetOrigin=' + targetOrigin + '&messageType=' + messageType + '&attributeId=' + attributeId;
```