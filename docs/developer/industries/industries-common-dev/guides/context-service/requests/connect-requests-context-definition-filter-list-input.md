---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ba016eb0d037a7bc819cb77d50132e3bf584f64a5ed38fbddefe04b03d81766
title: Context Definition Filter List Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/requests/connect-requests-context-definition-filter-list-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-context-definition-filter-list-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5293a157834ebf842ebbded20fafe82e27255bc7aeab2e9c2b274d683bcc097
products:
  - Industry Solutions
---

# Context Definition Filter List Input

Input representation for a list of Context Definition Filters

## JSON Example



```nolang
{
  "filters": [
    {
      "filterApiName": "FilterAccount",
      "filterName":"FilterAccount",
      "filtersPerNode": "{\"Account\":{\"filterCondition\":{\"attribute\":\"City\",\"operator\":\"EQUALS\",\"operands\":[{\"value\":\"Bengaluru\",\"type\":\"STRING\"}],\"composite\":false},\"orderByConditions\":[{\"orderByAttribute\":\"Name\",\"ascending\":false,\"nullsFirst\":false}],\"limit\":5}}",
      "contextDefinitionVersionId": "11pxx0000004VmmAAE"
    }
  ]
}
```

## Properties

| Name      | Type                                                                                     | Description                               | Required or Optional | Available Version |
| --------- | ---------------------------------------------------------------------------------------- | ----------------------------------------- | -------------------- | ----------------- |
| `filters` | [Context Definition Filter Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-context-definition-filter-input.md)[] | List of context definition filter inputs. | Required             | 65.0              |
