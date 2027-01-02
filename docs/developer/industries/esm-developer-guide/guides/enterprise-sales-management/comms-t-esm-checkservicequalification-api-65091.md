---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a31a54e59bda9d558c06372a186f2019afa5040fd81240792803cc5c3c1ae81
title: ESM_checkServiceQualification API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-esm-checkservicequalification-api-65091.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-esm-checkservicequalification-api-65091.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 271803c63cfd354f28a7dab90c7ed1596714628b1f305ddba9d58a0fa8ef9df1
products:
  - Industry Solutions
---

# ESM_checkServiceQualification API

Check service qualification for specific locations using TMF API.

## URI


```nolang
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

