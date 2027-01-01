---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0cc587549b757fb9a29ade5f81c72ce5a713d61edbe98ac6826caa7cd681f4e
title: Defer Sharing Calculations for Bulk Unified Employee License Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_defer_sharing_calculations_UEL_upgrades.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_defer_sharing_calculations_UEL_upgrades.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f84f8ecb10e857540292758d577d6faf6572cb71416c2a095e16228d770ff24c
description: Before you run a bulk user creation for the Unified Employee License, defer sharing calculations to avoid performance issues or failures. Also defer sharing calculations before you update sharing rules that impact the All Restricted Employee User group. Updates can then be completed before Salesforce recalculates sharing access for every affected record.
products:
  - Cross Cloud
release: "264"
---
# Defer Sharing Calculations for Bulk Unified Employee License Updates

Before you run a bulk user creation for the Unified Employee License, defer sharing calculations to avoid performance issues or failures. Also defer sharing calculations before you update sharing rules that impact the All Restricted Employee User group. Updates can then be completed before Salesforce recalculates sharing access for every affected record.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Enterprise, Performance, and Unlimited editions.

**Why:** Sharing calculations recalculate access for every affected record during any bulk update. For large user bases, this process can slow the update or cause it to fail. When calculations are deferred, the update can be successfully completed first.

**How:** Temporarily suspend automatic sharing rule calculations and resume them after you finish your updates.

#### See Also

- [_Salesforce Help_: Defer Sharing Calculations](https://help.salesforce.com/s/articleView?id=platform.security_sharing_defer_sharing_calculations.htm&language=en_US)
- [_Salesforce Help_: Defer Sharing Rule Calculations](https://help.salesforce.com/s/articleView?id=platform.security_sharing_rule_recalculation.htm&language=en_US)