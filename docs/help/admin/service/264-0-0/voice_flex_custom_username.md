---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54a86503551965e8950102840f307c5989c197f0aa0e6875566a0efdc5fa685a
title: Set Up Custom Name Format for the User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_flex_custom_username.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_flex_custom_username.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eac8ad45c16be767ba885a96c44d25baf2cdc594e104f37ac262d04406c9a8e2
description: If you do not set up a custom name format in the external client app or connected app, then the default name format is $User.Id & '@' & $Organization.Id.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up Custom Name Format for the User

If you do not set up a custom name format in the external client app or connected app, then the default name format is $User.Id & '@' & $Organization.Id.

### Required Editions

This article applies to:

- Salesforce Voice with Partner Telephony from Amazon Connect (Voice manually integrated with your Amazon Connect instance by importing the contact center definition XML file)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_important.png)

Important Starting in the Summer '26 release, connected apps can no longer be created. New contact centers use external client apps (ECA) for single sign-on (SSO). Contact centers created before the Summer '26 release will continue to use their connected apps for SSO.

To set up a custom name format in the external client app or connected app, add the required name format as the value of the `“https://aws.amazon.com/SAML/Attributes/RoleSessionName”` custom attribute. For example, add the value of the `“https://aws.amazon.com/SAML/Attributes/RoleSessionName”` custom attribute as `$User.Alias & '@' & $User.Id & '@' & $Organization.Id`. The value added for this custom attribute is used as username for the contact center users in Amazon Connect.