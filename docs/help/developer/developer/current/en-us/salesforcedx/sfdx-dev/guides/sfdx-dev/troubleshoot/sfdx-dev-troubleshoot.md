---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f46c77f2f599ea93fb50fcdf2ed8616fd16eb627946483d835076c7c2d5c115
title: Troubleshoot Salesforce DX
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/troubleshoot/sfdx-dev-troubleshoot.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-troubleshoot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74b7480c447061d90887cf803e6205557c1eed60ab77cc2d6fbab5c40273ecd0
products:
  - Salesforce Platform
---

# Troubleshoot Salesforce DX

Here are some tips to help you troubleshoot issues.

- **[Resolve Common Authorization Errors](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-troubleshoot-auth-errors.md#resolve-common-authorization-errors)**


    Errors sometimes occur when you run either `org login web` or `org login jwt` to log into and authorize an org. Here are some of the more common errors, what they mean, and what you can do to try to fix them.

- **[Error: No default dev hub found](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-troubleshoot-devhub-error.md)**


    You see this error when you try to create a scratch org due to an authorization issue.

- **[Unable to Work After Failed Org Authorization](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-troubleshoot-cancel-auth.md)**


    Sometimes you try to authorize a Dev Hub org or a scratch org using the Salesforce CLI or an IDE, but you don’t successfully log in to the org. The port remains open for the stray authorization process, and you can’t use the CLI or IDE. To proceed, end the process manually.

- **[Error: The consumer key is already taken](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-troubleshoot-consumer-key-taken.md)**


    Let’s say you run `project retrieve start` on an org in which you’ve created a connected app. When you try to deploy the retrieved source to a different org, the deploy fails with the error `The consumer key is already taken`. What happened?

- **[CLI Version Information](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-troubleshoot-cli-version.md)**


    Use these commands to view version information about Salesforce CLI.

**See Also**

- [Salesforce Trailblazer Community](https://success.salesforce.com/_ui/core/chatter/groups/GroupProfilePage?g=0F93A000000HTp1)
