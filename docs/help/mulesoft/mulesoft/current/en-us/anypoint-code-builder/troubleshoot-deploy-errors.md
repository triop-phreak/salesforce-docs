---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2e183b893481955552f76beaba6aa21785ba8d2743053d85eb77980733b003a3
title: Deployment Errors
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/anypoint-code-builder/troubleshoot-deploy-errors.md
canonical_url: https://docs.mulesoft.com/anypoint-code-builder/troubleshoot-deploy-errors
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7dab6f9d830951fdb964919ae1b9a36aebd1f93fdf71624129e624d56f35ceba
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
---
product: Anypoint Code Builder
---

# Deployment Errors

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

In Anypoint Code Builder, the error `Failed to deploy to CloudHub: 400` occurs when you deploy a
Mule application to CloudHub if the root organization or business group to which you are deploying
lacks a sufficient vCore allocation.

To address this isssue, increase the vCore allocation to the root organization or business group in
the **Sandbox** environment:

- To reallocate resources, see
  [Redistribute Resources Between Existing Business Groups](https://docs.mulesoft.com/access-management/business-groups#redistribute-resources).

- To manage environments, see [Anypoint Platform Environments](https://docs.mulesoft.com/access-management/environments).
  For additional help, contact your organization administrator for Anypoint Platform.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
