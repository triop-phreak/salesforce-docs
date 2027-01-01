---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f966666fe65f173db0d4003bd1b25ba7118ffd320a9cf7b2718df0c642be88d4
title: "Lifecycle Center Error: Repository Rule Violations When You Promote to the Final Stage"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/next_gen_devops_center_troubleshoot_branch_protection.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_troubleshoot_branch_protection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20883985e6808e253ffa334eeae1a1b3a56ba90ee43f513ea8edbcfcf267561f
description: A promotion to the final pipeline stage deploys the changes, but the promotion fails with a repository rule violation. The work items stay in the previous stage, and the promotion change request stays open.
products:
  - Salesforce Platform
release: "264"
---
# Lifecycle Center Error: Repository Rule Violations When You Promote to the Final Stage

A promotion to the final pipeline stage deploys the changes, but the promotion fails with a repository rule violation. The work items stay in the previous stage, and the promotion change request stays open.

Lifecycle Center shows one of these errors.

- \[remote rejected\] (push declined due to repository rule violations)
- remote: error: GH013: Repository rule violations found
- We couldn't complete this task

**Cause:** The production branch, such as `main`, has a branch protection rule or ruleset that blocks direct updates, such as a rule that requires a change request (pull request) before merging. When you promote work items to the final stage, Lifecycle Center updates the production branch directly by using the source control account connected to your pipeline. The rule rejects the update, and the promotion fails. Promotions to earlier stages aren't affected because they merge a change request.

**Action:**

- Ask your source control admin to let the account connected to Lifecycle Center bypass the rule on the production branch, or to turn off the rule. For GitHub rulesets, add the account to the bypass list with **Always allow**. See GitHub: [Managing rulesets for a repository](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/managing-rulesets-for-a-repository), GitHub: [Managing a branch protection rule](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/managing-a-branch-protection-rule), or Bitbucket: [Use branch permissions](https://support.atlassian.com/bitbucket-cloud/docs/use-branch-permissions/).
- Retry the promotion.
- To move the affected work items to the final stage, contact Salesforce Support. See [Include This Information When Contacting Salesforce Support](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_contact_support.htm&release=264.0.0&type=5 "When you contact Salesforce Support about a Lifecycle Center issue, gather these details before opening a case to help support resolve the issue faster.").
- Merge the open promotion change request into the production branch so that your repository matches your production environment.