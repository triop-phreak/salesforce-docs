---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e48c7396df2af9ca1eb763156c82cec2fc38ddefbb15cfdd82178af4f36a65a4
title: Bucketing Search Refinements in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_bucketing_search_refinements.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_bucketing_search_refinements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e8385ec0c41e9771360f2c187a5d2aa7b128db12d138a512c79e0751796526f
description: Use the bucket display name as a refinement option.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Bucketing Search Refinements in B2C Commerce

Use the bucket display name as a refinement option.

Use this option when the actual product value matches one of the values that are pre-defined as a comma-separated list. Define buckets of refinement values and provide a label for each bucket, which is eventually presented when drilling down on that attribute.

Testing Tips

Refresh the index when you:

- Use bucketing and the value lost changes.
- Update the library.

When the refresh is complete, make check that all changes are made correctly. Refresh after each library update.

Localization

To use localized bucket labels, supply a localized label for the bucket values for attribute refinements.