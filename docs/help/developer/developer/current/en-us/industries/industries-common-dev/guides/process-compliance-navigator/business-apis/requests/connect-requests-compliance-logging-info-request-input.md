---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad76f45ca79d4839e7abbf91132fae48e37ed9ce5950dfb2874063e07185885f
title: Compliance Logging Info Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/business-apis/requests/connect-requests-compliance-logging-info-request-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-compliance-logging-info-request-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5fd76c07956979d12b88a6f331dacbefa302be5b87d6782d0a51cac3bc0c0767
products:
  - Industry Solutions
---

# Compliance Logging Info Input

Input representation of a compliance logging request.

## JSON Example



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

## Properties

| Name          | Type                                                                                    | Description              | Required or Optional | Available Version |
| ------------- | --------------------------------------------------------------------------------------- | ------------------------ | -------------------- | ----------------- |
| `controllogs` | [Compliance​Control Log Value[]](connect-requests-compliance-controllog-value-input.md) | Control evaluation logs. | Required             | 64.0              |
