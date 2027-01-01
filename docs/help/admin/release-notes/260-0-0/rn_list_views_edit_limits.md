---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0a09ecf96ba00f69fb7fe13c14a5f2549005095c1d430e093abdb7cc2243ef3
title: List View Edit Limits Are Communicated More Clearly
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_list_views_edit_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_list_views_edit_limits.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da16873b19160c735f06f4ad2d880280fa02bc0e93aac5bb9d88a7c708261b95
description: List views rendered with Lightning Web Components (LWC) now prevent you from selecting or attempting to edit more than the supported maximum of 200 records at one time. Previously, if you selected more than 200 records, the edit icon still appeared and Salesforce didn’t restrict you from changing a field. However, when you attempted to apply your changes, an error notified you that your changes were unsaveable. To save you time and prevent the input of changes that can’t be saved, list views now enforce the 200-record limit earlier in the edit process.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# List View Edit Limits Are Communicated More Clearly

List views rendered with Lightning Web Components (LWC) now prevent you from selecting or attempting to edit more than the supported maximum of 200 records at one time. Previously, if you selected more than 200 records, the edit icon still appeared and Salesforce didn’t restrict you from changing a field. However, when you attempted to apply your changes, an error notified you that your changes were unsaveable. To save you time and prevent the input of changes that can’t be saved, list views now enforce the 200-record limit earlier in the edit process.

**Where:** This change applies to Lightning Experience in all editions.

#### See Also

- [_Knowledge Article_: List Views Rendered with Lightning Web Components (LWC)](https://help.salesforce.com/s/articleView?id=003960795&type=1&language=en_US)