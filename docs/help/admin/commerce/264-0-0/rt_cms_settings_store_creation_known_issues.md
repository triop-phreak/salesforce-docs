---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff2f31d3da4e4b26be23d7a3e8eab93570aa7ef29c9f71b4a6adb9d51634fcbd
title: Store Creation Known Issues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_store_creation_known_issues.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_store_creation_known_issues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76d0e194d4c4d518afa78ed6996431650f84982474b17dbe2bfb2a2269445019
description: Learn about issues to avoid when you create a store in Point of Sale CMS.
products:
  - Commerce
release: "264"
---
# Store Creation Known Issues

Learn about issues to avoid when you create a store in Point of Sale CMS.

If a store is created in Point of Sale CMS, it can't be updated or overwritten with values from a store feed.

If you edit and update values of a store that originated from a store feed, the changes will be overwritten the next time your store feed is run.

If you delete a store that originated from a store feed, and that store exists in a feed that is processed after the deletion, that store will appear again.