---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 831848eea7578109acef419541d4bfdbfb9d68c513a65217e2e5fb24627942b7
title: Generate More Flexible Shift Schedules with Shift Patterns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_workforce_mgmt_flexible_shift_patterns.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_flexible_shift_patterns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 265acd789a8308b63fe1662344aea5f94a70f2c8106810bf3d15e780a0db9be9
description: Repeat shift pattern entries by specifying the number of Occurrences for each entry. When generating shifts from a pattern, you can also automatically assign service resources. Shifts that can't be auto-assigned are assigned a status in the Tentative status category.
products:
  - Cross Cloud
release: "264"
---
# Generate More Flexible Shift Schedules with Shift Patterns

Repeat shift pattern entries by specifying the number of Occurrences for each entry. When generating shifts from a pattern, you can also automatically assign service resources. Shifts that can't be auto-assigned are assigned a status in the Tentative status category.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions. Workforce Management is available for an additional cost as an add-on license.

**Who:** Users with the Shift Scheduling Planner or Workforce Engagement Planner permission set can generate shifts from shift patterns.

**How:** Create or update a shift pattern to specify the number of **Occurrences** for each shift pattern entry. Then, in Schedule Manager or the Shifts list view, select **New from Pattern** to generate shifts, and optionally select **Automatically** **assign shifts to service resources.**