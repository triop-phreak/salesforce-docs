---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6068eecd997de8440050ea8e5716b887cbbd5f0a921a0db1084c0b8f49b3472e
title: Troubleshooting Registration Issues
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.14/troubleshoot-reg.md
canonical_url: https://docs.mulesoft.com/gateway/1.14/troubleshoot-reg
source_site: docs.mulesoft.com
content_type: documentation
content_hash: de938d7aca09b1127b133791a9164399a5f41fbbad0b4d09d8f17c51a72b145f
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.14"
latest: false
---
---
product: Omni Gateway
version: 1.14
---

# Troubleshooting Registration Issues

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

When registering Omni Gateway, you might encounter issues caused by incorrect access permissions,
and so on. The following topics provide possible causes for registration issues and describe how to
troubleshoot:

- [Performing Registration as a User Without Necessary Access Permissions](#no-permissions)

## Performing Registration as a User Without Necessary Access Permissions

Executing the registration command without having correct permissions can result in an error:

Couldn't execute register command successfully: rpc error: code = Internal desc = handler returned
neither error nor response message

### Cause

This issue occurs when the credentials that you provide for registration do not have the required
permissions.

### Solution

To resolve this error, perform the following steps:

1.  Navigate to **Access Management** as the organization administrator.

2.  Select **Users** from the main menu.

3.  Select the target organization user from the **Users** menu.

4.  From the **Permissions** tab, select **Runtime Manager**.

5.  Specify the environment in which to apply your permissions.

6.  Select the following from the **Select access** dropdown menu:

    - _Manage Servers_

    - _Read Servers_

7.  Click the **+** button.

Re-running the registration command should now result in success.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
