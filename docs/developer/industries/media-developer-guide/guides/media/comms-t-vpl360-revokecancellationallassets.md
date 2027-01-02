---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e838c12e4f2c6dfee791b15bb7419387e1aa817c7ea9fb8b9d311c9e7b1f1225
title: VPL360_RevokeCancellationAllAssets
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/comms-t-vpl360-revokecancellationallassets.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/comms-t-vpl360-revokecancellationallassets.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e78b7d833c34969555d835735ee337c0a875e359d4ebeb69f2e6d9c9b10b72fb
products:
  - Media
---

# VPL360_RevokeCancellationAllAssets

This Integration Procedure is used to revoke the in-progress cancellation of assets for an account.

## Sample Input


```nolang
"{
    ""AccountId"": ""0014W00002C0J1u""
}"

```

|Parameter|Required/Optional|
|---------|-----------------|
|AccountId|Required|

## Sample Output


```nolang
{"msg":"'Your cancellation has been Revoked Successfully. Please enjoy our services',"success":"true"}

```

## Called By

-   Flows:


    -   Self care: Subscription page

-   Components:


    -   LWC: vplS360SelfCareSubscriptionYourSubscription.js


## Calls

-   Remote Action:


    -   Class: vlocity_cmt.MediaCmexAppHandler

    -   Method: revokeCancelAllAssets


