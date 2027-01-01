---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 955af62e00d75d1bcc76d47383251829be2e35b72b7e8ab20d9dc2e3c04f09e7
title: Optimize Schedules with Fatigue-Aware Rules (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_workforce_mgmt_fatigue_aware_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_fatigue_aware_rules.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 947410d44853a5d5adbe67af6c6836cb5b0ae9bf52d8ec871ee6d75aa41dfc00
description: Balance operational demand with worker well-being by configuring fatigue-aware scheduling rules and optimization objectives. Define limits on consecutive high-intensity work, specify activities that reset fatigue, and configure resource break rules to help reduce worker exhaustion while maintaining staffing coverage. Use fatigue rules as hard constraints that prevent scheduling violations or as optimization objectives that allow the scheduler to favor healthier schedules while balancing operational requirements.
products:
  - Cross Cloud
release: "262"
---
# Optimize Schedules with Fatigue-Aware Rules (Beta)

Balance operational demand with worker well-being by configuring fatigue-aware scheduling rules and optimization objectives. Define limits on consecutive high-intensity work, specify activities that reset fatigue, and configure resource break rules to help reduce worker exhaustion while maintaining staffing coverage. Use fatigue rules as hard constraints that prevent scheduling violations or as optimization objectives that allow the scheduler to favor healthier schedules while balancing operational requirements.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions. Workforce Management is available for an additional cost as an add-on license.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note

_Schedule Optimization_ _is a pilot or beta service that is subject to the Beta Services Terms at_ [_Agreements - Salesforce.com_](https://www.salesforce.com/company/legal/agreements/) _or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the_ [_Product Terms Directory_](https://ptd.salesforce.com/)_. Use of this pilot or beta service is at the Customer's sole discretion._

**Who:** Users with the Workforce Engagement Planner permission set can configure fatigue-aware scheduling rules and optimize schedules.

**How:** In Workforce Management Setup, select **Scheduling Rules**, and create resource break and fatigue-related rules. Configure the rules and use schedule optimization to generate schedules.