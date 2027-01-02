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

    ![API Manager API Administration with the environment sandbox selected.](_images/environment3.png)

2.  In Switch Environment, select one of the other listed environments from among the available
    environments.

3.  Click **Switch**.

## See Also

- [Environments](../../access-management/environments)

- [Classifying an API instance into an Environment on API Manager](classify-api-task)
