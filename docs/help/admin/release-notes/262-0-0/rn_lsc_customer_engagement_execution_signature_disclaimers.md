---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4068d66245653daf218e2150ee99cdf97abfa3d71744da186843eb96dc9894c
title: Display Signature Disclaimers Based on a Healthcare Professional’s Country and Language
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_lsc_customer_engagement_execution_signature_disclaimers.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_execution_signature_disclaimers.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8adccd328c1c418e360b983ed889990e0bec429cbe1a01f5f779d49a1a83d950
description: Maintain regulatory compliance by dynamically displaying the correct signature disclaimers based on a healthcare professional’s (HCP) attributes, such as country and language. Field reps can present country-specific and language-appropriate legal statements during sample disbursements, even when working across borders and in multilingual regions. Disclaimer records are automatically filtered by using account or account–territory attributes, maintaining consistency with Consent Management and Medical Inquiry workflows.
products:
  - Cross Cloud
release: "262"
---
# Display Signature Disclaimers Based on a Healthcare Professional’s Country and Language

Maintain regulatory compliance by dynamically displaying the correct signature disclaimers based on a healthcare professional’s (HCP) attributes, such as country and language. Field reps can present country-specific and language-appropriate legal statements during sample disbursements, even when working across borders and in multilingual regions. Disclaimer records are automatically filtered by using account or account–territory attributes, maintaining consistency with Consent Management and Medical Inquiry workflows.

**Where:** This feature is available in:

- Lightning Experience in Enterprise and Unlimited editions with the Life Sciences Cloud license and the Life Sciences Cloud for Customer Engagement add-on license, and where the Life Sciences Cloud for Customer Engagement managed package is installed.
- Life Sciences Cloud mobile app for iOS (iPad only).

**How:** In the Admin Console, go to Consent Management and configure the Disclaimer Filtering Fields to specify the Account or Account Territory fields used for matching. Then, update the Filter Attribute Values on your Compliance Statement Definition records to correspond with the HCP’s country and language codes.