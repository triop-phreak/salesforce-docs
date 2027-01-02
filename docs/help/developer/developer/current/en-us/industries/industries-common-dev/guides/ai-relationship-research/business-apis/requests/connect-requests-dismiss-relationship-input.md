---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce892de222f06f21c3fab0b1ba6c7cae55e3428cc23ac4258be6c3c0e91dc3a1
title: Dismiss Relationship Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-relationship-research/business-apis/requests/connect-requests-dismiss-relationship-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-dismiss-relationship-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 568fdd560801d3280d4f69bd0f4a57384835321c5b9d83b98b82d684525270f1
products:
  - Industry Solutions
---

# Dismiss Relationship Input

Input representation that contains information about the relationship dismissal request.

## JSON Example



```nolang
{
  "reasonCode": "NOT_RELEVANT",
  "comment": null,
  "clientContext": { "surface": "RecordPage", "component": "RraInsightPanel" }
}

```

## Properties

| Name            | Type                 | Description                                                                                                                                                              | Required or Optional | Available Version |
| --------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `clientContext` | Map\<String, Object> | Optional UI context used for telemetry, such as page, component, or sessionId. The system doesn't persist this information in the relationship record.                   | Optional             | 67.0              |
| `comment`       | String               | Optional note that explains the reason for the dismissal of the relationship. Administrators or support tooling typically use this field.                                | Optional             | 67.0              |
| `reasonCode`    | String               | Reason to dismiss the relationship. Possible values include:<ul><li>`INCORRECT`</li><li>`NOT_RELEVANT`</li><li>`DUPLICATE`</li><li>`SENSITIVE`</li><li>`OTHER`</li></ul> | Optional             | 67.0              |
