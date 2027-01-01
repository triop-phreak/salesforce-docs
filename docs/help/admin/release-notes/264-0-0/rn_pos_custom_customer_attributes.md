---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 848ba54471acd7d00ac93e66259299b64a4ba0bc84df95013f2cc000ec41e255
title: Capture Your Own Customer Data from External Systems on Profiles and Receipts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_pos_custom_customer_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_custom_customer_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06e034c8a30dfdda569971f48f2c386c5932cf38afbf2eaaa4eefd1fad1f9d85
description: Capture, view, and update custom customer data, such as booleans, decimals, and strings, on customer profiles and order receipts. Map custom fields from your CRM or ERP system, such as NetSuite, to layouts, edit forms, and receipts with PS tags. Input constraints help keep the values your team enters accurate.
products:
  - Cross Cloud
release: "264"
---
# Capture Your Own Customer Data from External Systems on Profiles and Receipts

Capture, view, and update custom customer data, such as booleans, decimals, and strings, on customer profiles and order receipts. Map custom fields from your CRM or ERP system, such as NetSuite, to layouts, edit forms, and receipts with PS tags. Input constraints help keep the values your team enters accurate.

**Where:** This change applies to Point of Sale.

**How:** In CMS, go to **Integrations** and edit your CRM or ERP configuration. In the **Custom Fields** section, map each custom string, decimal, and boolean field to a field in your connected system. Then, in the CMS layout manager, add the matching PS tags to your Customer Profile, Edit Form, and Receipt layouts.

![Custom customer fields mapped to Salesforce fields in a CRM configuration in CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/commerce/rn_comm_pos_custom_attributes_crm_mapping.png) ![A custom customer boolean field mapped to a NetSuite field in an ERP configuration in CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/commerce/rn_comm_pos_custom_attributes_erp_custom_fields.png)

#### See Also

- [_Salesforce Help:_ Set Up Custom Customer Attributes for POS Profiles and Receipts (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_custom_customer_attributes.htm&language=en_US)