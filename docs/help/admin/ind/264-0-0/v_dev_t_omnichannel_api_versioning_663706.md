---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf75cb9dc1813911d1cb10476948d15de6659f6265ce4dcf81757564d6911201
title: Omnichannel API Versioning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_omnichannel_api_versioning_663706.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_omnichannel_api_versioning_663706.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d84799d8826206ba3f0ee71c2dcc20baed46be405459bd9675f888725010ad8a
description: Vlocity Omnichannel Web API URLs contain a version number (/v1, /v2, or /v3) after the base path. For example, https://instance.salesforce.com/services/apexrest/namespace/vx/….
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Omnichannel API Versioning

Vlocity Omnichannel Web API URLs contain a version number (/v1, /v2, or /v3) after the base path. For example, https://instance.salesforce.com/services/apexrest/namespace/vx/….

This version number indicates the version of the API itself, not the Vlocity Industry Cloud Applications release number. Vlocity enhances the web APIs without changing the version number as long as the APIs do not change in a way that would break clients that are using the API. If Vlocity must make a breaking change to the web API, the version number increments, creating a new API.