---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82a3818ee28dc5207bd7d900a49b261080984fd0f14141568cd60dfaf358c3b9
title: Event Log (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/business-apis/resources/connect-resources-log-event.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-log-event.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca858d84612e0b78329e11798106a53806ff9bbdf1105b965f075c0b674f247b
products:
  - Industry Solutions
---

# Event Log (POST)

Log compliance check events for control. This API supports a maximum number of 25 logs per request. You can make up to 200,000 audit log API calls per year.

## Resource



```nolang
/connect/compliance/log/logevent
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/compliance/log/logevent
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

64.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example



```nolang
{
  "controllogs": [
    {
      "controlVersionApiName": "LicenseCheckControl_V1",
      "isCompliant": true,
      "inContextOf": "001xx0000ABCDE",
      "status": "SUCCESS",
      "evaluationTime": "2022-10-31T09:00:00.594Z",
      "businessContextAndEvidence": {
        "clientId": "001Z9000002G3ygIAC",
        "advisorId": "005xx0000000000001",
        "productId": "00Pxx0000000000001",
        "acceptableRisk": "true",
        "productRisk": "85"
      },
      "complianceMessage": "Agent has an active license.",
      "transactionKey": "txn1234567890abcde",
      "errorId": "123",
      "errorMessage": "",
      "businessOperationsProcessApiName": "0022..."
    }
  ]
}
```

### Properties

| Name          | Type                                                                                                | Description              | Required or Optional | Available Version |
| ------------- | --------------------------------------------------------------------------------------------------- | ------------------------ | -------------------- | ----------------- |
| `controllogs` | [Compliance​Control Log Value[]](../requests/connect-requests-compliance-controllog-value-input.md) | Control evaluation logs. | Required             | 64.0              |

## Response Body for POST

[Compliance Logging Response](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-compliance-logging-response-output.md)
