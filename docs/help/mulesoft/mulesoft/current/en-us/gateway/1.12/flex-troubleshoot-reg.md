---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1edfcde2a6b62ffcccb3b608ec7e2fb6316a46b2acc54c689d33f9f188234709
title: Troubleshooting Registration Issues
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.12/flex-troubleshoot-reg.md
canonical_url: https://docs.mulesoft.com/gateway/1.12/flex-troubleshoot-reg
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b4f485b3451baa863701e04cd5a0082a5172f538f24d97f7740401171574bec5
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.12"
latest: false
---
---
product: Omni Gateway
version: 1.12
---

# Troubleshooting Registration Issues

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

When registering Anypoint Flex Gateway, you might encounter issues caused by incorrect access
permissions, and so on. The following topics provide possible causes for registration issues and
describe how to troubleshoot:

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
