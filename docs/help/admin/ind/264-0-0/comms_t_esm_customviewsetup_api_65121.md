---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9312ce2bb1469fae3e9dd83049b4131614acc94a85e8ca1b206d991fece4308f
title: ESM_CustomViewSetup API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_esm_customviewsetup_api_65121.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_esm_customviewsetup_api_65121.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b7cc8be4578e48a9dc0789fe362f002d48e792ac8dcf21cfa61c2ec9178e963
description: Store information about the custom views created for the Summary page.
products:
  - Communications
release: "264"
---
# ESM\_CustomViewSetup API

Store information about the custom views created for the Summary page.

This API is used to determine the fields shown on the Summary page for each option selected in the **Displaying** list. It also determines the OmniScript that is launched by the **Enrich Quote** button for each option selected in the **Displaying** list.

The information stored by this API includes: 

- The list of read-only fields shown on the Summary page.
- The list of fields  displayed on the Summary page for each option selected in the **Displaying** list.
- The name of the  OmniScript launched for each option selected in the **Displaying** list. The relevant OmniScript is launched when you click **Enrich Quote**.

## URI

```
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