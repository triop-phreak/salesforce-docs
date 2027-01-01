---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9bddeb8f44a50b5063eb57be1d9b02126a0683c34cf0c0a546693540df713da
title: Mergeability Rules and Merge Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_promotion_mergeability.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_promotion_mergeability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e44dd7bf2bd55bb4af529006014286b9c86e285e31cd84eea696c1a994c77f99
description: Lifecycle Center blocks promotions if there’s a conflict, if a test failed, or if a mergeability rule or merge setting isn’t met.
products:
  - Salesforce Platform
release: "264"
---
# Mergeability Rules and Merge Settings

Lifecycle Center blocks promotions if there’s a conflict, if a test failed, or if a mergeability rule or merge setting isn’t met.

Lifecycle Center honors the source control system’s mergeability rules and merge settings.

- Work items can be marked Ready to Promote only when the changes are deemed mergeable. Mergeability is determined either by merge conflicts or custom mergeability rules. If the source control system identifies merge conflicts with the changes, then the changes can’t be promoted until the conflicts are resolved.
- Similarly, if custom mergeability rules or merge settings haven’t been met for the changes, then the changes can't be promoted until those rules are met.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_important.png)

Important When you promote to the final pipeline stage, Lifecycle Center updates the production branch directly instead of through pull requests. If the production branch has a branch protection rule or ruleset that requires a pull request or restricts who can push, add the source control account that you connect to Lifecycle Center to the bypass list. Otherwise, the rule blocks the promotion and the promotion fails. See [Set Up GitHub as Your Source Control](https://help.salesforce.com/s/articleView?id=platform.devops_center_set_your_source_control.htm&release=264.0.0&type=5 "Configure your GitHub repository to store project files and manage team access."), [Set Up Bitbucket as Your Source Control](https://help.salesforce.com/s/articleView?id=platform.devops_center_setup_bitbucket_as_source_control.htm&release=264.0.0&type=5 "Configure your Bitbucket Cloud repository to store project files and manage team access. Each Lifecycle Center pipeline requires its own Bitbucket Cloud repository as the single source of truth."), and [Lifecycle Center Error: Repository Rule Violations When You Promote to the Final Stage](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_troubleshoot_branch_protection.htm&release=264.0.0&type=5 "A promotion to the final pipeline stage deploys the changes, but the promotion fails with a repository rule violation. The work items stay in the previous stage, and the promotion change request stays open.").

To improve release quality, we recommend that you set up and use [DevOps Testing](https://help.salesforce.com/s/articleView?id=platform.devops_testing_improve_release_quality_with_devops_testing.htm&language=en_US).

#### See Also

- [_GitHub documentation_: Managing Protected Branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches)
- [_Bitbucket documentation_: Pull Request and Merge Settings](https://support.atlassian.com/bitbucket-cloud/docs/pull-request-and-merge-settings/)