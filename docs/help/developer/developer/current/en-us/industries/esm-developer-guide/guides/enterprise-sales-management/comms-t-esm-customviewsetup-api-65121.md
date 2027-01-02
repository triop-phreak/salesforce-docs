---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e213419be79d1f29229aad93728109f49389ee2d1e43acc6849c1068adb59a9f
title: ESM_CustomViewSetup API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-esm-customviewsetup-api-65121.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-esm-customviewsetup-api-65121.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cfe00a69505a7a422b954eb04f75b1fc37e5ecb3d1e9d282c045ffef88a058f5
products:
  - Industry Solutions
---

# ESM_CustomViewSetup API

Store information about the custom views created for the Summary page.

This API is used to determine the fields shown on the Summary page for each option selected in the **Displaying** list. It also determines the OmniScript that is launched by the **Enrich Quote** button for each option selected in the **Displaying** list.

The information stored by this API includes: 

-   The list of read-only fields shown on the Summary page. 

-   The list of fields  displayed on the Summary page for each option selected in the **Displaying** list.

-   The name of the  OmniScript launched for each option selected in the **Displaying** list. The relevant OmniScript is launched when you click **Enrich Quote**.


## URI


```nolang
/services/apexrest/vlocity_cmt/v1/integrationprocedure/ESM_CustomViewSetup/
```

## HTTP Method

POST

## Request

```
{}
```

## Response

```
{}
```

