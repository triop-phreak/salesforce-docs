---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c98afb4838aae5689fc56595a4bff226e76eba37367a519eb9bd4942ac8d7523
title: Simplify REST API Version Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_api_rest_latest.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_rest_latest.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7a3d96bd34a77149a8d498d56fffcec945871a96e01e4677c0555da82e47530
description: You can now use latest instead of a numbered version in a REST API URI. Your request is routed to the most recent REST API version that is supported by your org. This is indicated in the response of the List Available REST API Versions resource.
products:
  - Cross Cloud
release: "264"
---
# Simplify REST API Version Management

You can now use `latest` instead of a numbered version in a REST API URI. Your request is routed to the most recent REST API version that is supported by your org. This is indicated in the response of the List Available REST API Versions resource.

**Where:** This change applies to Lightning Experience and Salesforce Classic in API Enabled Group, Professional, Enterprise, Performance, Unlimited, Developer, and Database.com editions.

**How:** In a REST API URI, as seen in the following example, replace the version segment `vXX.0` with `latest`.

```
https://<MyDomainName>.my.salesforce.com/services/data/latest/sobjects/Account
```

#### See Also

- [_REST API Developer Guide_: Introducing Lightning Platform REST API](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/intro_rest.htm)