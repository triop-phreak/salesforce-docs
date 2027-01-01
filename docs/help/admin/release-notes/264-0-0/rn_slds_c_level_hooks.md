---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd283c487f5de0c633ad6bef8ab5427151f65f8a96c7bffd99555fb27e4bf174
title: Customize Components with the SLDS 2 Styling API and Component-Level Hooks (Developer Preview)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_slds_c_level_hooks.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_slds_c_level_hooks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18a4ef7c9ca458fecbf9456d0447a18e45e742be2966c56227d7e4b12eb40ff3
description: We're expanding our styling hook system with a full Styling API that now includes component-level hooks. Use the Salesforce Lightning Design System 2 (SLDS 2) Styling API component-level styling hooks to gain granular control over individual design components without affecting global styling hooks or other components.
products:
  - Cross Cloud
release: "264"
---
# Customize Components with the SLDS 2 Styling API and Component-Level Hooks (Developer Preview)

We're expanding our styling hook system with a full Styling API that now includes component-level hooks. Use the Salesforce Lightning Design System 2 (SLDS 2) Styling API component-level styling hooks to gain granular control over individual design components without affecting global styling hooks or other components.

**Where:** These changes apply to Salesforce Lightning Design System 2 (SLDS 2) and Lightning Experience.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Component-level hooks are available as a developer preview. Component-level hooks aren't generally available unless or until Salesforce announces its general availability in documentation or in press releases or public statements. All commands, parameters, and other features are subject to change or deprecation at any time, with or without notice. Don't implement functionality in production with these commands or tools.

**Why:** Component-level hooks are CSS custom properties (`--slds-c-{component}-*`) that you can use to customize spacing, colors, borders, shadows, and typography for specific components while maintaining upgrade-safe theming. They inherit through Shadow DOM boundaries, so they work seamlessly in Lightning Web Components. Component-level styling hooks, organized by category such as spacing, radius, and color, support a modifier pattern where variant styles cascade automatically.

**How:** To request access to the component-level styling hooks developer preview, create a case on [Salesforce Help](https://help.salesforce.com). Reference component-level styling hooks in your CSS to customize specific components. For example, to increase button padding, set `--slds-c-button-spacing-inline-start` and `--slds-c-button-spacing-inline-end` to larger values. Component-level styling hooks reference global styling hooks by default, so you can customize individual hooks or change the global styling hooks that they reference. For variants, reassign hooks within modifier classes—the values cascade to all properties using those hooks.

#### See Also

- [_Salesforce Lightning Design System 2_: Styling API](https://www.lightningdesignsystem.com/2e1ef8501/p/319e5f-styling-hooks)
- [_Salesforce Lightning Design System 2_: Component-Level Styling Hooks](https://www.lightningdesignsystem.com/2e1ef8501/p/0213f9-component-level-styling-hooks)