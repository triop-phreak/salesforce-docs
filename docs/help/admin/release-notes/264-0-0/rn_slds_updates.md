---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea9cb65b03e9b176959dcf9a50d8b8db96cf3fbefdd389088d565dbc39cc72ec
title: Lightning Design System Component Blueprints Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_slds_updates.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_slds_updates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66dc0829ec8db79e0544000f832cf88706947523b2c4669d08cc189e953880f5
description: Get more out of SLDS component blueprints and utilities with these enhancements and bug fixes.
products:
  - Cross Cloud
release: "264"
---
# Lightning Design System Component Blueprints Updates

Get more out of SLDS component blueprints and utilities with these enhancements and bug fixes.

**Where:** These changes apply to Salesforce Lightning Design System (SLDS) and Lightning Experience.

**When:** These changes are in Winter '27.

**How:**

- To resize table columns on touch screens in data tables, you can now resize without a dragging gesture. This fix addresses a Web Content Accessibility Guidelines (WCAG) requirement for touch and alternative input users. Previously, column resizing relied solely on a drag interaction, which wasn't accessible for users with motor impairments or those using touch-only input.
- To improve link visibility in data tables, text color in data tables changes to pure black so that links meet the 3:1 color contrast ratio required by WCAG standards. This change helps users with low vision distinguish links from surrounding text without relying on underlines or other visual indicators. This change applies automatically to all data tables using the `.slds-table` class. The table body text color now maps to pure black (`--slds-g-color-neutral-base-0`) via the `--slds-s-table-color` styling hook.
- To control right-to-left (RTL) layout behavior on tooltips, you can now choose physical or logical nubbin classes. The positioning for SLDS 2 nubbins, small visual indicators that point to a trigger element, now matches SLDS 1 behavior by using physical or pinned direction classes. When you use the base nubbin classes like `slds-nubbin_left` or `slds-nubbin_right`, the visual position stays on the same edge in RTL layouts. To turn on auto-flipping RTL behavior, use the new logical nubbin classes like `slds-nubbin_start` and `slds-nubbin_end`. These classes use CSS logical properties that flip automatically with `dir="rtl"`. This change applies to custom Lightning components. Lightning Base Components (LBC) may behave differently.

#### See Also

- [_Salesforce Lightning Design System 2_: Data Table](https://www.lightningdesignsystem.com/2e1ef8501/p/86f13a-data-table)
- [Salesforce Lightning Design System 2: Tooltip](https://www.lightningdesignsystem.com/2e1ef8501/p/532fc5-tooltip)
- [Salesforce Lightning Design System 1: Popover Nubbins](https://v1.lightningdesignsystem.com/components/popovers/#Nubbins)
- [WCAG 2.2: Dragging Movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html)
- [WCAG 2.2: Non-text Contract](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)