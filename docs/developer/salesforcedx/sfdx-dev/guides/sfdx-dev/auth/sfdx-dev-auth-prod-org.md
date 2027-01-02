---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3bbbfd6b1b40920380b6cd28d8b24caf93bd841625fb7660ea8600500c553d2a
title: Authorize Your Production Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/auth/sfdx-dev-auth-prod-org.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-auth-prod-org.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 608d0723eaa586d8d471b216e0f331d2901ae09288989ef4dde3e4bc0f39ed3e
products:
  - Salesforce Platform
---

# Authorize Your Production Org

JWT and Web-based flows require a production org with sandbox licenses instead of a Dev Hub. However, it’s OK if your production org is also a Dev Hub org.

The examples in [Authorize an Org Using the JWT-Based Flow](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_auth_jwt_flow.htm#sfdx_dev_auth_jwt_flow) and [Authorize an Org Using the Web-Based Flow](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_auth_web_flow.htm#sfdx_dev_auth_web_flow) are geared toward scratch orgs. Follow these tips to successfully authorize your production org.

- Be sure to use `https://login.salesforce.com` for `sfdcLoginUrl` in sfdx-project.json file. Alternatively, you can use `org login jwt --instance-url` to specify the URL directly on the command line. This value overrides the login URL you specified in the sfdx-project.json file.
- Specify the username for your production org when running the `org login jwt` command. No need to specify a Dev Hub or indicate a default Dev Hub.
- The JWT authorization flow requires that you create a connected app. When you create the connected app, log in to your production org, not a Dev Hub org.
