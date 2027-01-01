---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 690553edba87ee398fb1aa752be5d1fa2241691a2b274325866f9da7e8ab3d62
title: Customize Managed Prompt Templates with Overrides
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_einstein_prompt_builder_template_overrides.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_prompt_builder_template_overrides.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a6e1c723f386f41855a77e550dc3e6cf38e81442e9596c5937e41db44283d2f
description: Customize prompt templates delivered through managed packages by creating your own versions. When a template is configured as overridable, create and activate local versions of the template without modifying the original packaged template.
products:
  - Cross Cloud
release: "262"
---
# Customize Managed Prompt Templates with Overrides

Customize prompt templates delivered through managed packages by creating your own versions. When a template is configured as overridable, create and activate local versions of the template without modifying the original packaged template.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Einstein for Platform, or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations.

**When:** This feature is available starting the week of May 5, 2026.

**Why:** Previously, prompt templates delivered through managed packages were immutable. Subscribers could only clone templates to create independent copies, which disconnected them from publisher updates. Overridable templates allow subscribers to customize prompt behavior while preserving the publisher’s ability to deliver upgrades and maintain control of packaged components.

**How:** Publishers configure a prompt template as overridable before packaging it. After installation in a subscriber org, users can open the managed template in Prompt Builder and create a new version to override the packaged version. If the override version is activated, it becomes the active template for that org while the publisher’s versions remain available through package upgrades.

#### See Also

- [_Salesforce Help_: Packaging Considerations for Prompt Templates](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_considerations_packaging.htm&language=en_US)