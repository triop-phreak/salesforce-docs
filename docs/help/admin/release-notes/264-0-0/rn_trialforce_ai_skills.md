---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc544d7899b9525320eae78fabc33235852c6d6920c93682ea9142b6e561b3a6
title: Create and Track Trial Orgs with AI Skills
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_trialforce_ai_skills.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_trialforce_ai_skills.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e73fffcb62141d3e71e789865a562bfe8786d1068c3b3bdc54458d01c9a094db
description: Use AI Skills to manage your trial orgs directly from your AI coding client. AI Skills are packaged instruction sets that give AI coding clients specialized knowledge for building on the Salesforce platform. When you describe what you want in natural language, two skills help you create trial, Developer Edition, and Trialforce orgs, and track when your orgs expire.
products:
  - Cross Cloud
release: "264"
---
# Create and Track Trial Orgs with AI Skills

Use AI Skills to manage your trial orgs directly from your AI coding client. AI Skills are packaged instruction sets that give AI coding clients specialized knowledge for building on the Salesforce platform. When you describe what you want in natural language, two skills help you create trial, Developer Edition, and Trialforce orgs, and track when your orgs expire.

**Where:** This change applies to Trialforce, which is available in Developer, Professional, and Enterprise editions.

**Why:** Two AI Skills are available for Trialforce:

- [dx-org-trial-expiration-check](https://github.com/forcedotcom/sf-skills/tree/main/skills/dx-org-trial-expiration-check): Check when trial orgs, Developer Edition orgs, or scratch orgs expire, or whether they've already expired. Generate structured output (JSON or CSV) to create alerts or cron jobs for orgs that are about to expire, get guidance on backing up an org before it expires, and learn how to extend a trial.
- [platform-trial-org-create](https://github.com/forcedotcom/sf-skills/tree/main/skills/platform-trial-org-create): Create a Salesforce trial org, Developer Edition org, or Trialforce org, and check your trial org sign-up status.

**How:** AI Skills are available from the [forcedotcom/sf-skills repository](https://github.com/forcedotcom/sf-skills) on GitHub. Add the skills to your AI coding client, and then describe your task in natural language. For example, to provision an org, write a request like “Provision a trial org from a Trialforce template.”

#### See Also

- [_ISVforce Guide_: Salesforce AI Skills for Trialforce](https://developer.salesforce.com/docs/platform/isvforce/guide/trialforce-ai-skills.html)
- [_Salesforce Development Plugin Guide_: AI Skills](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html)