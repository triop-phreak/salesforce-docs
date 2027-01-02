---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f88e9370424af7b4b56ef2561b98646ed220f3e6e33089cb98fb60153002650
title: Rendering Related Lists with Large Data Volumes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-large-data-volumes-bp/guides/cce/ldv-deployments/ldv-deployments-case-studies-rendering-related-lists.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-case-studies-rendering-related-lists.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ca234dd2281d02e1e74609fa1dbeb8aff297550eace0db7cb2ee794acd644a8
products:
  - Salesforce Platform
---

# Rendering Related Lists with Large Data Volumes

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Situation

The customer had hundreds of thousands of account records and 15 million invoices, which were within a custom object in a master-detail relationship with the account. Each account record took a long time to display because of the Invoices related list’s lengthy rendering time.

## Solution

The delay in displaying the Invoices related list was related to data skew. While most account records had few invoice records, there were some records that had thousands of them.

To reduce the delay, the customer tried to reduce the number of invoice records for those parents and keep data skew to a minimum in child objects. Using the `Enable Separate Loading of Related Lists` setting allowed the account detail to render while the customer was waiting for the related list query to complete.

