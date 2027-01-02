---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac4784b065d071a1ea476cbd67e71f43fc437cabf2b9381d89913248cb75b1b7
title: Salesforce AI Skill for Dev Hub
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/devhub/sfdx-devhub-ai-skill.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-devhub-ai-skill.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3022f80e1825841dc1d77cde3b177a5ddfb7c44e37f74c23f45a7c673fb1927
products:
  - Salesforce Platform
---

# Salesforce AI Skill for Dev Hub

Use the `dx-org-devhub-configure` AI Skill to manage Dev Hub from your AI coding client.

AI Skills are packaged instruction sets that give AI coding clients specialized knowledge for building on the Salesforce platform. Skills are available from the [forcedotcom/sf-skills repository](https://github.com/forcedotcom/sf-skills) in GitHub. See [AI Skills](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html) in the _Salesforce Development Plugin Guide_ for more information.

Use the [dx-org-devhub-configure](https://github.com/forcedotcom/sf-skills/tree/main/skills/dx-org-devhub-configure) skill to configure your Dev Hub with these tasks:

- Enable Dev Hub on a Salesforce org to create scratch orgs, second-generation managed packages (2GP), or unlocked packages.
- Check whether Dev Hub is already enabled on an org.
- View how many scratch orgs a Dev Hub can create.
- Configure your Dev Hub preferences, such as enabling 2GP, unlocked packages, org shape exports, or scratch org snapshots.
- List the active scratch orgs created from a Dev Hub.

**note:** You can’t enable Dev Hub in a sandbox.

Sample prompts:

- “Enable Dev Hub.”
- “Set up this org for scratch orgs.”
- “Enable scratch org snapshots for this Dev Hub.”
- “Check if Dev Hub is on.”
- “How many scratch orgs do I have left?”
- “Enable org shape export.”
- “List the scratch orgs on my Dev Hub.”
