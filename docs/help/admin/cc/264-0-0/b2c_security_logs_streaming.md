---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0dfe06e170b385e5032af7b1f7d03d097a6afbab8ceebfb7a81e3822e16d233a
title: Security Logs Streaming
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_security_logs_streaming.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_security_logs_streaming.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6acdb2040d1108e5e2010afd4a0ed794cc306a6725c7f8cb6ada07aad2631634
description: B2C Commerce security logs contain sensitive information such as login info, and client download info.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Security Logs Streaming

B2C Commerce security logs contain sensitive information such as login info, and client download info.

## Roles and Permissions

To set up security logs streaming requires the Log Center External Admin role. With the Log Center External Admin role you are able to:

- Create and update Security Logs streaming configuration
- Add users to the edit permission list. Users on the permissions list can update the security logs streaming configuration

When a user's role changes from "Log Center External Admin" to "User," any streaming security logs they configured are disabled. Another "Log Center External Admin" user must set up a new stream. If the user was on the edit permission list, they can still edit the existing configuration.

The Enable Security Logs option is not active for users not assigned the Log Center External Admin role

See Also:

- [Roles Managed in Account Manager](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_roles.htm&type=5&language=en_US)

- **[Stream Security Logs](https://help.salesforce.com/s/articleView?id=cc.b2c_stream_security_logs.htm&release=264.0.0&type=5)**  
    To set up B2C Commerce security logs streaming, configure the Enable Security Logs option.