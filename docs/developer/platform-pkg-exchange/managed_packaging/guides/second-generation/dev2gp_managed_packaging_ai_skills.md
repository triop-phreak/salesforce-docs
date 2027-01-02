---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5fc5eb96097a5897b796bf0122a259a157cf384c695105f99031e3b7b4458e8a
title: Salesforce AI Skills for Managed Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/second-generation/dev2gp_managed_packaging_ai_skills.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/dev2gp_managed_packaging_ai_skills.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc6dc2aa3cc083b5a89fa4810d27d99606f7995d181fe6c6e14e53020c6cc37a
products:
  - AppExchange
---

# Salesforce AI Skills for Managed Packages

Use AI Skills to manage your packages from your AI coding client.

An AI Skill is a reusable set of instructions and assets that gives an AI coding agent Salesforce context, recommended development patterns, and error-handling guidance. AI Skills are available from the [forcedotcom/sf-skills](https://github.com/forcedotcom/sf-skills) repository in GitHub. See [Use AI Skills for Salesforce Development
](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html) in the _Salesforce Development Plugin Guide_ for more information.

## dx-pkg-post-install-configure

Automate the post-install configuration for any Salesforce managed package. The post-install configuration can include permission sets, object or field permissions, page layouts, Visualforce page access, and tab settings. The skill asks you for confirmation when implementing any permission, profile, or security changes. You make changes to tool configuration, connected app, and org-wide security settings manually.

Before you use the `dx-pkg-post-install-configure` skill, you must have the following:

- A fully authenticated org with active Salesforce admin permissions.
- Salesforce-hosted Model Context Protocol (MCP) servers enabled. The `sf-sobject-all` MCP server is required. `sf-metadata` MCP servers are optional.
- The target package already installed in the org.
- Post-installation documentation that the agent can access.

**note:** The skill doesn’t open links or run shell commands within your documentation. Enter those links in your prompts, or run those shell commands directly.

See [dx-pkg-post-install-configure](https://github.com/forcedotcom/sf-skills/tree/main/skills/dx-pkg-post-install-configure) in GitHub.

Sample prompts:

- “I’ve just installed ExamplePackage. Configure its permission sets.”
- “Set up ExamplePackage.”
- “I've installed a managed package called ExamplePackage. Run the post-install setup for me.”

## dx-packaging-push-upgrade-configure

Plan, schedule, monitor, and abort push upgrades for 2GP managed and unlocked packages from a Dev Hub. The skill shows you the plan and the list of orgs, and asks for your confirmation before it schedules or aborts anything.

See [dx-packaging-push-upgrade-configure](https://github.com/forcedotcom/sf-skills/tree/main/skills/dx-packaging-push-upgrade-configure) in GitHub.

Sample prompts:

- “Push version 2.0.1 of ExamplePackage to eligible subscribers.”
- “Schedule the push upgrade of ExamplePackage version 2.0.1 to start December 1.”
- “List the subscribers that have ExamplePackage installed and what version they have.”
- “Batch the rollout of ExamplePackage version 2.0.1 by time zone.”
- “What’s the progress of the push upgrade for ExamplePackage version 2.0.1?”
- “Cancel the scheduled push upgrade of ExamplePackage version 2.0.1 before it starts.”

## dx-packaging-convert-1gp-to-2gp-create

Convert a managed-released first-generation managed package (1GP) to a second-generation managed package (2GP), and then verify the converted package version and its code coverage. Optionally, you can use this skill to promote the converted package to the released state.

See [dx-packaging-convert-1gp-to-2gp-create](https://github.com/forcedotcom/sf-skills/tree/main/skills/dx-packaging-convert-1gp-to-2gp-create) in GitHub.

Sample prompts:

- “Convert ExamplePackage to 2GP.”
- “Create a 2GP package version from ExamplePackage.”
- “Check whether the 2GP-converted ExamplePackage passed code coverage.”
- “Troubleshoot the 2GP conversion failure for ExamplePackage.”

## dx-packaging-move-to-2gp-subscriber-migration-plan-generate

After you convert a managed-released 1GP package to 2GP, generate a plan for migrating subscriber orgs to the 2GP package version. Retrieve subscriber statuses, organize subscriber orgs into groups, and create a plan (sandbox migration, testing, and production org migration). This skill supports only packages that have passed the AgentExchange security review.

See [dx-packaging-move-to-2gp-subscriber-migration-plan-generate](https://github.com/forcedotcom/sf-skills/tree/main/skills/dx-packaging-move-to-2gp-subscriber-migration-plan-generate) in GitHub.

Sample prompts:

- “Migrate the subscribers of ExamplePackage to the 2GP-converted version.”
- “Plan the migration of ExamplePackage subscribers to the 2GP version.”
- “Push migrate ExamplePackage subscribers to the 2GP version.”
- “What’s the progress of migrating ExamplePackage subscribers to the 2GP version?”
- “Which subscribers can migrate to the 2GP version of ExamplePackage?”
- “I converted ExamplePackage to 2GP. What’s the next step?”

## dx-packaging-move-to-2gp-migrate

Fully transition your managed package development from 1GP to 2GP.

Before you run this skill, make sure that you’ve completed all phases of transitioning to 2GP development. See [Three Phases of Package Migration Development](https://developer.salesforce.com/docs/atlas.en-us.pkg1_dev.meta/pkg1_dev/migration_three_stages.htm) for more information.

See [dx-packaging-move-to-2gp-migrate](https://github.com/forcedotcom/sf-skills/tree/main/skills/dx-packaging-move-to-2gp-migrate) in GitHub.

Sample prompts:

- “Move our 1GP package to 2GP development.”
- “Complete the 1GP to 2GP migration cutover.”
