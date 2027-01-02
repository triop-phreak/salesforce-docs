---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c83f4d798bda533a3bf7a80b6737aa701b97447efacbf598cff3548de55fc72d
title: Document Decision Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/discovery-framework/connect-requests-document-decision-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-document-decision-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6bfeae86f118d2fc96c18018fd6186c7519392fc98c00b93657f9d0b4e17d6a3
products:
  - Industry Solutions
---

# Document Decision Input

Input representation of the Document Decision request.

## JSON Example



```nolang
{
  "inputs": [
    {
      "Country": "USA",
      "State": "CA"
    }
  ]
}
```

## Properties

| Name     | Type                        | Description                                                                                                               | Required or Optional | Available Version |
| -------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `inputs` | List\<Map\<String, Object>> | List of inputs passed to Decision Table. Each key is a Decision Table field name, and each value is valid for that field. | Required             | 59.0              |
