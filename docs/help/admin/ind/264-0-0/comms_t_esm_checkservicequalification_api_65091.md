---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23b26a2e529d618931d47b7c05c3b86dd549e146dc7f9bf8d0ba814ba391782e
title: ESM_checkServiceQualification API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_esm_checkservicequalification_api_65091.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_esm_checkservicequalification_api_65091.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfdb864f512f23080fa9f004a9c2eb47054810b3ed02618dadabce5ea67cc6ca
description: Check service qualification for specific locations using TMF API.
products:
  - Communications
release: "264"
---
# ESM\_checkServiceQualification API

Check service qualification for specific locations using TMF API.

## URI

```
/services/apexrest/vlocity_cmt/v1/integrationprocedure/ESM_checkServiceQualification/
```

## HTTP Method

POST

## Request

```
{
 “QuoteMemberIds”: [
 “a5Y5f000000Jf2VEAS”,
 “a5Y5f000000Jf2WEAS”,
 “a5Y5f000000Jf2XEAS”
 ],
 “SelectedServiceName”: [
 “Internet-test”,
 “Landline-test”,
 “TV-test”,
 “Mobile-test”
 ]
}
```

## Response

The response is too large to capture. Please run the IP to know more.