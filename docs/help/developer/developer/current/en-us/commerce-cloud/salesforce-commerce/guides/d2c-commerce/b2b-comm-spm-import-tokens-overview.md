---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9591fe4013794367361b9be40def1e6ff49d29945b40d7b0360325d4dd9fff33
title: Import Existing Tokenized Payment Methods into Salesforce
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/d2c-commerce/b2b-comm-spm-import-tokens-overview.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-comm-spm-import-tokens-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02a5fba5ac7d102454f0f5b76ee1eff972d4949cebeba82db861f529982e9905
products:
  - B2B Commerce
---
# Import Existing Tokenized Payment Methods into Salesforce

Use this process to import and use your customers’ existing tokenized payment details in Salesforce. When you create Saved Payment Method (SPM) records, these tokens become available for transactions initiated directly from your Salesforce org.

This scenario is ideal for customers you're onboarding who have already tokenized their bank accounts or credit cards outside Salesforce using a payment gateway, including Salesforce native or third-party payment gateways. By mapping the existing tokens and related details to SPM records, Salesforce creates a unique Saved Payment Method ID for each imported record. This makes the payment method ready for future transactions.

There are some important considerations to keep in mind when you use this approach:

- The SavedPaymentMethod object is available as a standard sObject resource, allowing you to create and delete SPM records.
- The SavedPaymentMethod object is customizable. A Salesforce Admin can add custom fields for capturing additional payment gateway details not supported by the standard fields.

## Prerequisites

Before you begin, make sure your Salesforce organization and the user performing the operation meet these requirements:

- Read-write access to the SavedPaymentMethod object.
- Salesforce Payments license and ManageMySavedPaymentMethods user permission.
- ManageSavedPaymentMethods user permission and Revenue Cloud license.
