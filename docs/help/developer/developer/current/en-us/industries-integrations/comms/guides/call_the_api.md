---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a64a8e9793271dda47cec81935d6e9ed9b1a4aae6b4c9dd176548bb3cd5590e
title: Call the API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/call_the_api.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/call_the_api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4954e76b50760ea8e81a9cdde728f51a2e015c58be6cafd9e0b1bf0064d54a3
products:
  - Communications
---
# Call the API

Communications Cloud TM Forum APIs use the following URL format:

```
<Domain name>/<TMF API>/<API version>/<Resource type>
```

where

- **Domain name**:
  - **For US region in the Production environment** - api.commscloud.salesforce.com
  - **For US region in the Sandbox environment** - api.commscloud.salesforce.com/sandBox/
  - **For EU region in the Production environment** - eu.api.commscloud.salesforce.com
  - **For EU region in the Sandbox environment** - eu.api.commscloud.salesforce.com/sandBox/
- **TMF API** - Code of the TMF API
- **API version** - TMF API version
- **Resource type** - TMF resource type

The URL format in this topic applies to Mule Gateway access. For Direct Access (Connect/Apex REST) sample URLs and payloads, refer the respective TMF API use cases.
To improve performance of OmniStudio-based APIs, [disable unused optional fields](https://developer.salesforce.com/docs/industries/communications/guide/disabling_fields.md) in the DataRaptor.
