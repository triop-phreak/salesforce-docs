---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0196bc72928a8bd5511ece6b090feffe721becb52ec635fb6f241bb26d51666a
title: VPL360_DoSignIn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/comms-t-vpl360-dosignin.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-dosignin.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7cb4614ee8b8026d4069c073763399d678d569f67f228c62265f2a66712b092
products:
  - Media
---

# VPL360_DoSignIn

This Integration Procedure allows existing customers to log in to the self care portal.

## Sample Input


```nolang
{
	"password": "Aug2020!",
	"userName": "john@example.org"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|password|Required|
|userName|Required|

## Sample Output


```nolang
{
"redirectUrl":"URL to be redirected to",
"msg":"Login Successful"
}

```

## Called By

-   Flows:


    -   Self care: Customer Login

-   Components:


    -   LWC: vplS360SelfCareLogin.js


## Calls

-   Remote Action: performSignIn


    -   Class: VPLUserDetails

    -   Method: doSignIn


