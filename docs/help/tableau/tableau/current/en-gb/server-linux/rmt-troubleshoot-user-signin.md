---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 27736250f82094381b001f75fc2af5a9ae8c0c359a308e4c8cf2648bce603f28
title: Troubleshoot User Authentication
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/rmt-troubleshoot-user-signin.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/rmt-troubleshoot-user-signin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 42e4e01e34b9d5f1486154857138401248b98084fe7e660106a160eb8f7dcbb9
description: Troubleshoot user authentication and sign-in issues in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Troubleshoot User Authentication

When a Resource Management Tool user is unable to sign in to RMT, there are a few different reasons why this might happen. Your troubleshooting steps depend on what version of RMT you are using, and what kind of authentication the user is configured for.

## Troubleshoot RMT user authentication issues

When a user is unable to sign into Resource Management Tool, troubleshoot the problem by verifying the following:

- Is the user name they are entering added as a user in RMT?
- What type of authentication does the user have in RMT?
    - **Local:** If the user has local auth, reset the password and give them the new one.
    - **Delegated** (Version 2023.1.0 and later)**:**
        - If the user has delegated auth, make sure their user name is correctly entered into RMT. It should not include the domain either before or after the user name:
            - Correct: `<username>`
            - Incorrect: `<subnet.network>\<username>` or `<username@<subnet>.<network>`
        - Have the user confirm their credentials by signing into another system that uses their domain credentials.
        - Make sure the user is not locked out due to excessive failed sign in attempts (this is not something RMT handles; they'll need to work with their IT help desk on this).

**Note:** Beginning with version 2025.1.1 we added anti-domain lockout configuration which allows you to set a threshold of consecutive failed sign in attempts before RMT stops attempting to sign in. This is designed to give you flexibility to configure RMT to stop trying to sign in, and avoid domain lockouts due to too many failed attempts. For more information, see: [Supported configuration keys](https://help.tableau.com/current/server-linux/en-gb/rmt-admin-cmdline.htm#SupportedConfigKeys_rmt)

## Using logs to troubleshoot authentication problems

Logs for authentication issues can be found at: `\[Install Directory]\master\logs\web\tabrmt_YYYMMDD.log`.

Error strings to look for:

- "Invalid password for user" - A user entered the valid username, mapped to an RMT user assigned Local authentication, but provided an invalid password.
- "User failed to provide the correct password" - A user entered the correct username, mapped to an RMT user assigned delegated authentication, but provided an invalid password.
- "Executing action method \\"Tableau.PowerTools.Server.Master.Web.Controllers.AuthenticationController.Login" - A sign in attempt is being made.

## Who can do this

You need to be a Administrator on the machine and be a Resource Monitoring Tool Administrator in order to troubleshoot user authentication issues.