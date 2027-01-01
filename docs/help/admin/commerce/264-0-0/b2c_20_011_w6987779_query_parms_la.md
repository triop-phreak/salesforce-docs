---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78787442e2579b08e7dbfcfdcf2fbd7a9e5225c260aab98ce0780e9fe1f6d2ae
title: Query Parameters Correctly Returned for Request.getHttpQueryString()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_011_w6987779_query_parms_la.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_011_w6987779_query_parms_la.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 034fce15fa75cd64a44f058ac7d687691dbb1b096b2a3490229e281f547de29c
description: B2C Commerce Script API dw.system.Request.getHttpQueryString() now correctly returns query parameters that are part of a short URL. Previously, the query parameters were not returned. This fix addresses a Release 20.1 regression issue.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Query Parameters Correctly Returned for Request.getHttpQueryString()

B2C Commerce Script API `dw.system.Request.getHttpQueryString()` now correctly returns query parameters that are part of a short URL. Previously, the query parameters were not returned. This fix addresses a Release 20.1 regression issue.