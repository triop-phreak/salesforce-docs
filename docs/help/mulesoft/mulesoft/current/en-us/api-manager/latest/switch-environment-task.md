---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0eac72c51a375cc683aabe211e291374360dc9172071b501009c85ac14a8f79c
title: Switching Environments
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-manager/latest/switch-environment-task.md
canonical_url: https://docs.mulesoft.com/api-manager/latest/switch-environment-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: db617a4412289bc0bb984024cc4d860cdf876c64774e9773e12aa691aa768ef3
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
---
product: API Manager
version: 2.x
is-latest-version: true
---

# Switching Environments

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This procedure describes how to switch an API from one environment to another and assumes you have
added multiple environments to your organization. If you added no environments, none are listed when
you attempt to switch. Exception: The Unclassified environment might appear. If you have upgraded
APIs from the earlier versions of API Manager, you might have APIs residing in the Unclassified
environment. You need to classify these APIs. See link below.

> [!NOTE] API Manager does not support switching to the Design environment.

This procedure assumes you added multiple environments in **Access Management** > **Environments** >
**Add Environment**.

1.  In API Manager, click the environment control. In the following example, this control is labeled
    SANDBOX:

    ![API Manager API Administration with the environment sandbox selected.](/mulesoft/current/en-us/api-manager/latest/_images/environment3.png)

2.  In Switch Environment, select one of the other listed environments from among the available
    environments.

3.  Click **Switch**.

## See Also

- [Environments](https://docs.mulesoft.com/access-management/environments)

- [Classifying an API instance into an Environment on API Manager](https://docs.mulesoft.com/api-manager/latest/classify-api-task)
