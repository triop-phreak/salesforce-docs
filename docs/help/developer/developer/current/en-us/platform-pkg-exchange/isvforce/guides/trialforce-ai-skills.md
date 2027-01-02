---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fac756125a3e9315ba4668a1ddbbd2e586a3a5dfcdd07034a4c661dfb88e357
title: Salesforce AI Skills for Trialforce
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/trialforce-ai-skills.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/trialforce-ai-skills.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a8ee19c95ccf75dab66e4baeeff55003a05eeddbafdb8fa4007e322083a2167
products:
  - AppExchange
---

# Salesforce AI Skills for Trialforce

Use AI Skills to manage your Trialforce orgs directly from your AI coding client.

AI Skills are packaged instruction sets that give AI coding clients specialized knowledge for building on the Salesforce platform. Skills are available from the [forcedotcom/sf-skills repository](https://github.com/forcedotcom/sf-skills) in GitHub. See [AI Skills](https://developer.salesforce.com/docs/platform/salesforce-skills-plugins/guide/overview.html) in the _Salesforce Development Plugin Guide_ for more information.

[**dx-org-trial-expiration-check**](https://github.com/forcedotcom/sf-skills/tree/main/skills/dx-org-trial-expiration-check)

Check when trial orgs, Developer Edition orgs, or scratch orgs expire or if they have already expired. Generate structured output (JSON or CSV) to create alerts or cron jobs for orgs that are about to expire. Get guidance on how to back up an org before it expires. Ask how to extend a trial.

Sample prompts:

- “When does my trial org expire?"
- "Is my trial still active or has it expired?"
- "Which of my orgs are expiring soon?"
- "Set up a cron job for expiring orgs."
- "Back up my org before it expires."
- "How do I renew my Developer Edition org?”

[**platform-trial-org-create**](https://github.com/forcedotcom/sf-skills/tree/main/skills/platform-trial-org-create)

Create a Salesforce trial org, Developer Edition org, or Trialforce org.

**note:** If you have [Environment Hub configured](https://developer.salesforce.com/docs/platform/isvforce/guide/environment-hub-intro.html) and have the required permissions and licenses, this skill can also help you create a Partner Developer Edition org.

Sample prompts:

- “Create a trial org.”
- “Spin up a Developer Edition org.”
- “Provision a trial org from a Trialforce template.”
- “Check my trial org sign-up status.”
