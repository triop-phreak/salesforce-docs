---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a43d016f1fe4fbaaf93242e8dfdd030440845d2021217252a3bb41395856569
title: Authentication Methods for the Omnistudio Build Tool (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_build_tool_auth.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_build_tool_auth.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf86c2a46b66be6fa12e9a49852a22cdf316dd3f8f5cf834da13c87a4bb4414d
description: "For the managed package runtime, use one of three available authentication methods for the Build Tool: Salesforce DX CLI, org properties files, or OAuth authentication. Salesforce DX CLI is recommended."
products:
  - Omnistudio
release: "264"
---
# Authentication Methods for the Omnistudio Build Tool (Managed Package)

For the managed package runtime, use one of three available authentication methods for the Build Tool: Salesforce DX CLI, org properties files, or OAuth authentication. Salesforce DX CLI is recommended.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

## Salesforce DX CLI

If you’re using a Salesforce DX org, use `-sfdx.username` for authentication. The Build Tool uses the Salesforce DX information from `sf org display --target-org <username or alias>`. The org can be a scratch org, or one authorized through `sf org login web`.

## Org Properties Files

Alternatively, create your own property files for your source and target Salesforce orgs with these settings:

```
sf.username = < Salesforce Username > 
sf.password = < Salesforce Password + Security Token > 
sf.loginUrl = < https://login.salesforce.com or https://test.salesforce.com for Sandbox > 
```

Use this command format:

```
vlocity packExport -propertyfile <filepath> -job <filepath>
```

If your CI/CD server is behind a proxy, specify the proxy URL with a username and password by adding this line to your property file:

```
sf.httpProxy: http://[<Proxy server Username>:<Proxy server Password>@]<Proxy hostname>[:<Proxy Port>]
```

For best results, use named properties files for each org. For example:

```
build_source.properties and build_target.properties
```

## OAuth

As another alternative, the Build Tool supports OAuth style information sent through the command line or property file.

```
vlocity packExport -sf.accessToken <accessToken> -sf.instanceUrl <instanceUrl> -sf.sessionId <sessionId>
```

If you use the OAuth method, include `oauthConnection: true` in your job file.