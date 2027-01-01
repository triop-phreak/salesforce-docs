---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d25453d896df374a59ef3b00c854e84538bc9b42e14fca85fe1cdc811ad9113
title: Add and Manage Saved Payment Methods by Using Pre-Tokenized Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_billing_insert_tokens_bulk_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_insert_tokens_bulk_import.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebc235903555ad12573512c4acc5787473c0e222508f9a5ac66bf7e79fbb2d43
description: Bring your existing payment methods from native and third-party payment gateways into your Salesforce org by migrating the corresponding payment method tokens. You can import specific payment method tokens either individually or use a CSV file to upload multiple tokens into your Salesforce org. Map the tokens to specific payment types, including emerging options, such as digital wallets. Use the saved payment methods, without any further configuration, for both batch payment processing and in the Sale, Authorize, and Capture APIs. Integrate payment methods into your Salesforce org by bringing in external UI components from vendors of your choice.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Add and Manage Saved Payment Methods by Using Pre-Tokenized Data

Bring your existing payment methods from native and third-party payment gateways into your Salesforce org by migrating the corresponding payment method tokens. You can import specific payment method tokens either individually or use a CSV file to upload multiple tokens into your Salesforce org. Map the tokens to specific payment types, including emerging options, such as digital wallets. Use the saved payment methods, without any further configuration, for both batch payment processing and in the Sale, Authorize, and Capture APIs. Integrate payment methods into your Salesforce org by bringing in external UI components from vendors of your choice.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Billing license.

**Who:** To import payment method tokens, you need the Payment Admin or the Payment Operations User permission sets. To embed third-party UI components on the self-service Billing portal, users need the Billing Portal User permission set.

**How:** To import a payment method token, use the SavedPaymentMethod API. To import multiple payment method tokens, use the Bulk API.

#### See Also

- [_Object Reference for the Salesforce Platform_: SavedPaymentMethod](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_savedpaymentmethod.htm)
- [_Bulk API 2.0 and Bulk API Developer Guide_: Bulk API](https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/asynch_api_intro.htm)