---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de68b0080587b4a943af5ee8c7715707401e1bec30ebac47a5a24d07a0c93b85
title: Reason Code Use Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_reason_code_use_cases.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_reason_code_use_cases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d1bab6a826fd4ce67231581118b857248b13730fd2bd89b31a0857b41fc0b5c
description: View use cases for various reason codes in the Point of Sale (POS) app.
products:
  - Commerce
release: "264"
---
# Reason Code Use Cases

View use cases for various reason codes in the Point of Sale (POS) app.

## Reason Code with Additional Text Input Value

The POS app will show a text field at the bottom of the reason code popup if a discount reason code configured with this flag enabled is enabled. Any text value can be entered in this text field. If the associate decided to select any other reason code, then the text entered will be cleared. Use case for this type of reason code is for any other reason which doesn't fit in already configured reason codes. For example, Others.![Reason Code with Additional Text Input Value](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_settings_reason_code_additional_text_input_value.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Only one reason code is allowed to be configured as an additional input field flag. If more than one reason code is configured with this flag then only the last one configured will be used on the app.

## Reason Code With Default Non-editable Value

A discount reason code, configured with the default value of 30 applies the 30% discount at the transaction level while performing a sale. The discount percentage gets populated based on reason code default value and is not editable.![Reason Code With Default Non-editable Value](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_settings_default_non_editable_reason_code.jpg)

## Reason Code Without Default Value

Reason code store promotion is configured as a regular reason code that doesn't have any default value. It allows the user to enter the discount value.

![Reason Code With Default Value](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_settings_reason_code_no_default_value.jpg)