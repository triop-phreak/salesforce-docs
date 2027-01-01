---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32e9566ee437391ede178e486f882ad647864492d1e899323b94cb5806774cf4
title: Support Larger-Scale Assets with Extended Asset Line Numbering
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_cpq_support_larger_scale_assets_with_extended_asset_line_numbering.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_support_larger_scale_assets_with_extended_asset_line_numbering.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 417f4c483794106a7f7bfb017a4c456c3413feb0464f105571185045d9528c57
description: Maintain unique identifiers for high-volume accounts by expanding your asset identification scale. You can manage up to 9,999,999 root assets without any duplicate numbering issues during assetization. This enhancement ensures line number uniqueness within the context of each account.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Support Larger-Scale Assets with Extended Asset Line Numbering

Maintain unique identifiers for high-volume accounts by expanding your asset identification scale. You can manage up to 9,999,999 root assets without any duplicate numbering issues during assetization. This enhancement ensures line number uniqueness within the context of each account.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Communications, Media, and Energy & Utilities managed package.

**Who:** This feature is available to users with the Industries CPQ license and the necessary permissions to configure the system. It’s supported on both the Classic and Standard Cart APIs.

**How:** From the CPQ Configuration Setup, enable the ExtendedLineNumberModeEnabled CPQ custom setting. Enabling this setting is permanent and irreversible to ensure continuous data integrity.

#### See Also

- [_Salesforce Help_: Configure Extended Asset Line Numbering for Large Accounts](https://help.salesforce.com/s/articleView?id=ind.comms_configuring_extended_asset_line_numbering.htm&language=en_US)