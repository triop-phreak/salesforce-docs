---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d268283db764701055314f3b77f34a566c82efed5289ed17c8efd7e1dce242d8
title: Get Null Values Easily with the New Is Null Operator in Data Mappers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_os_is_null.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_os_is_null.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5cff8c7739ad40c1edc04333735aeeb3b0ef748b1dc852c771920449436a0713
description: Use the new IS NULL operator in Omnistudio Data Mapper Extract and Turbo Extract to filter null or empty records. Previously, the equality operator (=) didn’t consistently handle null filtering, often requiring complex workarounds. For example, to get records with empty account IDs, a Data Mapper operation such as AccountId = null AND Phone != null was required. With the IS NULL operator, you can explicitly filter blank fields, without adding an additional condition, such as != null.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Get Null Values Easily with the New Is Null Operator in Data Mappers

Use the new IS NULL operator in Omnistudio Data Mapper Extract and Turbo Extract to filter null or empty records. Previously, the equality operator (=) didn’t consistently handle null filtering, often requiring complex workarounds. For example, to get records with empty account IDs, a Data Mapper operation such as AccountId = null AND Phone != null was required. With the IS NULL operator, you can explicitly filter blank fields, without adding an additional condition, such as != null.

**Where:** This change applies to Lightning Experience, Experience Cloud sites, and all versions of Enterprise, Performance, and Unlimited editions where Omnistudio is enabled.

**Who:** This feature is available to Omnistudio customers who use the standard runtime and standard designer.