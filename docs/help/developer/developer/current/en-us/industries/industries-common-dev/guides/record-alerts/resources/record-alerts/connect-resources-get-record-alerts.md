---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cef28ad1d5bf77515e6f6091b5d58bd4c1108b88282088d50b8d66d833ebc0d7
title: Record Alerts (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/record-alerts/resources/record-alerts/connect-resources-get-record-alerts.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-get-record-alerts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b6905568253929d3d0a391aebda03de28d6cded20617c581d51eb0b742ae35a
products:
  - Industry Solutions
---

# Record Alerts (GET)

Retrieve a list of active record alerts.

## Resource



```nolang
/recordalerts
```

## Resource Examples



```nolang
https://{yourInstance}.salesforce.com/services/data/{vXX.X}​/recordalerts
?whatId=a0URO000000Ccbz2AC
```

{vXX.X} is the API version.

{yourInstance} is the domain name of your Salesforce instance.



```nolang
https://{yourInstance}.salesforce.com/services/data/{vXX.X}recordalerts
?parentId=001RO000002JPkrYAG
```



```nolang
https://{yourInstance}.salesforce.com/services/data/{vXX.X}recordalerts
?whatId=a0URO000000Ccbz2AC&parentId=001RO000002JPkrYAG
```

## Available Version

54.0

## Requires Chatter

No

## HTTP Methods

GET

## Request Parameters for GET

| Parameter Name | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Required or Optional | Available Version |
| -------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `parentId`     | String | The related parent record ID on which a record alert is created.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Optional             | 54.0              |
| `whatId`       | String | The Salesforce object record ID on which a record alert is created.<br>Note: For external alerts, `whatId` can be any valid Salesforce ID. For internal alerts, `whatId` can only be polymorphic objects including all custom objects.<br>Supported polymorphic objects are:<br><ul><li>`Account`</li><li>`Asset`</li><li>`BusinessMilestone`</li><li>`Campaign`</li><li>`Contract`</li><li>`Contact`</li><li>`Case`</li><li>`Claim`</li><li>`InsurancePolicy`</li><li>`InsurancePolicyCoverage`</li><li>`InteractionSummary`</li><li>`Lead`</li><li>`LoanApplication`</li><li>`LoanApplicantEmployment`</li><li>`LoanApplicantIncome`</li><li>`LoanApplicationProperty`</li><li>`LoanApplicationFinancial`</li><li>`LoanApplicationAsset`</li><li>`LoanApplicationLiability`</li><li>`Opportunity`</li><li>`PersonLifeEvent`</li><li>`ResidentialLoanApplication`</li><li>`All Custom Objects`</li></ul> | Required             | 54.0              |

## Response Body for GET

[Record Alert Collection](https://developer.salesforce.com/docs/industries/responses/connect-responses-record-alert-collection.md)
