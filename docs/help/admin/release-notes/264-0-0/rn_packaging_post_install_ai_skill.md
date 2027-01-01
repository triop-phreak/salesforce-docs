---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 140112bbb74b8c276ff2c59c4eaa3b13b58a0b2555298ebc59a753a9f47b2c6e
title: Manage Your Packages with AI Skills
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_packaging_post_install_ai_skill.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_packaging_post_install_ai_skill.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 820495c65234cfa9ec520c9f551a647203d249ab71887d4080ee7cb05c5aadaa
description: Use AI Skills to manage post-install, push upgrade, and package migration tasks from your AI coding client. An AI Skill is a reusable set of instructions and assets that gives an AI coding agent Salesforce context, recommended development patterns, and error-handling guidance. With AI Skills for managed packages, you can automate post-install configuration, convert first-generation managed packages (1GP) to second-generation managed packages (2GP), and schedule and monitor push upgrades.
products:
  - Cross Cloud
release: "264"
---
# Manage Your Packages with AI Skills

Use AI Skills to manage post-install, push upgrade, and package migration tasks from your AI coding client. An AI Skill is a reusable set of instructions and assets that gives an AI coding agent Salesforce context, recommended development patterns, and error-handling guidance. With AI Skills for managed packages, you can automate post-install configuration, convert first-generation managed packages (1GP) to second-generation managed packages (2GP), and schedule and monitor push upgrades.

**Where:** These changes apply to first-generation managed packaging, second-generation managed packaging, and unlocked packages.

**Why:** These AI Skills are available for managed packages.

- [dx-pkg-post-install-configure](http://google.com/url?q=https://github.com/forcedotcom/sf-skills/tree/main/skills/dx-pkg-post-install-configure&sa=D&source=docs&ust=1794009880730326&usg=AOvVaw1D_U2gHIHRVS5ETvt_Yn31)**:** Automate the post-install configuration for any Salesforce managed package, including permission sets, object and field permissions, page layouts, Visualforce page access, and tab settings.
- [dx-packaging-push-upgrade-configure](https://github.com/forcedotcom/sf-skills/tree/main/skills/dx-packaging-push-upgrade-configure): Plan, schedule, monitor, and cancel push upgrades for 2GP managed and unlocked packages from a Dev Hub.
- [dx-packaging-convert-1gp-to-2gp-create](https://github.com/forcedotcom/sf-skills/blob/main/skills/dx-packaging-convert-1gp-to-2gp-create): Convert a managed-released 1GP package to 2GP, and then verify the converted package version and its code coverage. You can also use this skill to promote the converted package to the released state.
- [dx-packaging-move-to-2gp-subscriber-migration-plan-generate](https://github.com/forcedotcom/sf-skills/blob/main/skills/dx-packaging-move-to-2gp-subscriber-migration-plan-generate): After you convert a managed-released 1GP package to 2GP, generate a plan for migrating subscriber orgs to the 2GP package version. Retrieve subscriber statuses, organize subscriber orgs into groups, and create a plan (sandbox migration, testing, and production org migration).
- [dx-packaging-move-to-2gp-migrate](https://github.com/forcedotcom/sf-skills/tree/main/skills/dx-packaging-move-to-2gp-migrate): Fully transition your managed package development from 1GP to 2GP.

**How:** AI Skills are available from the [forcedotcom/sf-skills](https://github.com/forcedotcom/sf-skills/tree/main) repository on GitHub. Add the skills to your AI coding client, and then describe your task in natural language. For example, to configure a package after installation, prompt your client with a request like "Set up ExamplePackage."

#### See Also

- [_Second-Generation Managed Packaging Developer Guide_: Salesforce AI Skills for Managed Packages](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/dev2gp_managed_packaging_ai_skills.html)
- [_Salesforce Development Plugin Guide_: Use AI Skills for Salesforce Development](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html)