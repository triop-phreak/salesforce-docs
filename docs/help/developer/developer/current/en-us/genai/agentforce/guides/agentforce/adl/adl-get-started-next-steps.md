---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11b144f12e91608e03b7f63edb6312fb8f2e306f0b0927abf7624df0056eb82d
title: Untitled
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/adl/adl-get-started-next-steps.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/adl-get-started-next-steps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 285eb4fd9e52b6f338d497e3aacd8e4fa4b3a3d4fcbdc0883770d9c4873993be
products:
  - Agentforce
---
## Next Steps

After the data library is ready, you can perform other operations. For more information, see the [ADL Resource Reference](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_adl.htm) in the Connect REST API Developer Guide.

### List All Libraries

```shell
curl -s "$ORG_URL/services/data/v66.0/einstein/data-libraries" \
  -H "Authorization: Bearer $ACCESS_TOKEN" | jq '.'
```

### List File Libraries Only

```shell
curl -s "$ORG_URL/services/data/v66.0/einstein/data-libraries?sourceType=SFDRIVE" \
  -H "Authorization: Bearer $ACCESS_TOKEN" | jq '.'
```

### Get a Specific Library

```shell
curl -s "$ORG_URL/services/data/v66.0/einstein/data-libraries/$LIBRARY_ID" \
  -H "Authorization: Bearer $ACCESS_TOKEN" | jq '.'
```

### List Files in a Library

```shell
curl -s "$ORG_URL/services/data/v66.0/einstein/data-libraries/$LIBRARY_ID/files" \
  -H "Authorization: Bearer $ACCESS_TOKEN" | jq '.'
```

To paginate through the list of files, use the `pageSize` (default 50, max 200) and `offset` (default 0) query parameters.

```shell
curl -s "$ORG_URL/services/data/v66.0/einstein/data-libraries/$LIBRARY_ID/files?pageSize=2&offset=1" \
  -H "Authorization: Bearer $ACCESS_TOKEN" | jq '.'
```

You can also filter by file processing status.

```shell
curl -s "$ORG_URL/services/data/v66.0/einstein/data-libraries/$LIBRARY_ID/files?status=INDEXING" \
  -H "Authorization: Bearer $ACCESS_TOKEN" | jq '.'
```

### Update Library Metadata

```shell
curl -s -X PATCH "$ORG_URL/services/data/v66.0/einstein/data-libraries/$LIBRARY_ID" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "masterLabel": "Updated Library Name",
    "description": "Updated description"
  }' | jq '.'
```

### Delete a Library

```shell
curl -s -X DELETE "$ORG_URL/services/data/v66.0/einstein/data-libraries/$LIBRARY_ID" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -w "\nHTTP Status: %{http_code}\n"
```
