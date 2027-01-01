---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ad6dec5c19acd0583660700669ccd0fe8bbe4d1faf6b6b176192baec52ad937
title: Prevent Filename Errors with Case-Insensitive Date and Time Tokens in Automation Studio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mce_prevent_filename_errors.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mce_prevent_filename_errors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b2b78d10fbcc05b59d54597377bcd560ec5e428fbebf082b44c22457d5a2cd5
description: Data Extract and File Transfer activities now recognize replacement tokens in filename patterns regardless of letter case. Whether you use %%Year%%, %%year%%, or %%YEAR%%, the token resolves correctly instead of appearing as literal text in the filename. This change brings Data Extract and File Transfer in line with Import and Export activities, which already support case-insensitive tokens, and prevents file generation and matching errors.
products:
  - Cross Cloud
release: "264"
---
# Prevent Filename Errors with Case-Insensitive Date and Time Tokens in Automation Studio

Data Extract and File Transfer activities now recognize replacement tokens in filename patterns regardless of letter case. Whether you use %%Year%%, %%year%%, or %%YEAR%%, the token resolves correctly instead of appearing as literal text in the filename. This change brings Data Extract and File Transfer in line with Import and Export activities, which already support case-insensitive tokens, and prevents file generation and matching errors.

**Where:** These changes apply to Marketing Cloud Engagement Corporate and Enterprise editions.