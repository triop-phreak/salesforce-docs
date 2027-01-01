---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43532711af1334add1f44aad5364a0d7f2505e893559aafe774f625e608afad2
title: API Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_api_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_api_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c396041f70b5b205ea23f4df069edfa2a116224703840e2bd07d5014824863ca
description: Configure remote site settings and named credentials to control and secure API callouts, and understand the purpose of the Platform Integration User.
products:
  - Security
release: "264"
---
# API Access

Configure remote site settings and named credentials to control and secure API callouts, and understand the purpose of the Platform Integration User.

- **[Configure Remote Site Settings](https://help.salesforce.com/s/articleView?id=xcloud.configuring_remoteproxy.htm&release=264.0.0&type=5)**  
    Configure settings for a remote site.
- **[Named Credentials](https://help.salesforce.com/s/articleView?id=xcloud.named_credentials_about.htm&release=264.0.0&type=5)**  
    Intended to secure and simplify authenticated API callouts to external systems, a named credential specifies the URL of a callout endpoint and its required authentication parameters in one definition. To streamline your Apex code and simplify the setup of authenticated callouts, specify a named credential as the callout endpoint.
- **[Platform Integration User](https://help.salesforce.com/s/articleView?id=xcloud.security_platform_integration_user.htm&release=264.0.0&type=5)**  
    The Platform Integration User, sometimes called the System User, is an internal, API-only user that integrates features across Salesforce. This user allows Salesforce applications to securely access data on different properties.