---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5adef2e1fbc80564a71eb63f6bfcd4717b40af2bfe3ca43c5253041fe7956250
title: Get the Policy Snapshot of a Job Session
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_get_session_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_get_session_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 319f2781d94e7912c36f7b2cdce64d4470ba0b79fafaa04f96716c019923b533
description: Returns the scan policy settings applied to a specific scan job session.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Get the Policy Snapshot of a Job Session

Returns the scan policy settings applied to a specific scan job session.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with the Salesforce Shield or Data Detect Licenses.</td></tr></tbody></table>

## Example

```
curl  https://MyDomainName.my.salesforce.com/services/data/v68.0/datadetect/policies/jobsession/snapshot -H "Authorization: Bearer token"  -H "Content-Type: application/json" -d @policy.json -X POST
```

## Request Body Schema

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:25%"> <col style="width:25%"> <col style="width:25%"> <col style="width:25%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">jobSessionId</td><td class="slds-cell-wrap" style="vertical-align:top;">string</td><td class="slds-cell-wrap" style="vertical-align:top;">required</td><td class="slds-cell-wrap" style="vertical-align:top;">ID of the job session to get the scan policy of</td></tr></tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example REQUEST BODY

```

{
     "jobSessionId": "0YYxx0000000001AAA"
}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example 200 RESPONSE BODY

```
{
  "jobSessionId": "0YYxx0000000001AAA",
  "policyId": "0XXxx0000000001AAA",
  "name": "Contact PII Scan",
  "description": "Scans Contact records for emails and phone numbers",
  "scanType": "PatternMatch",
  "startTime": "2026-08-01T00:00:00.000Z",
  "endTime": "2026-08-31T23:59:59.000Z",
  "dataDetectPolicyObjects": [
    {
      "id": "0ZAxx0000000001AAA",
      "name": "Contact",
      "objectReference": "Contact",
      "dataDetectPolicyId": "0XXxx0000000001AAA",
      "dataDetectPolicyObjFields": [
        {
          "id": "0ZBxx0000000001AAA",
          "name": "Email",
          "fieldName": "Email",
          "dataDetectPolicyObjectId": "0ZAxx0000000001AAA"
        },
        {
          "id": "0ZBxx0000000002AAA",
          "name": "Phone",
          "fieldName": "Phone",
          "dataDetectPolicyObjectId": "0ZAxx0000000001AAA"
        }
      ]
    }
  ],
  "dataDetPlcySstvDataCatgs": [
    {
      "id": "0ZCxx0000000001AAA",
      "name": "EMAIL",
      "dataCategory": "EMAIL",
      "dataDetectPolicyId": "0XXxx0000000001AAA"
    }
  ],
  "dataDetPlcyMdatScanCrits": [
    {
      "id": "0ZDxx0000000001AAA",
      "name": "Exclude system fields",
      "criteria": "FieldName",
      "type": "Exclude",
      "value": "SystemModstamp",
      "dataDetectPolicyId": "0XXxx0000000001AAA"
    }
  ],
  "dataDetPlcyDataSrchExpss": [
    {
      "id": "0ZExx0000000001AAA",
      "name": "Employee ID",
      "expression": "EMP-[0-9]{6}",
      "isCaseSensitive": false,
      "isKeywordSearch": false,
      "dataDetectPolicyId": "0XXxx0000000001AAA"
    }
  ],
  "dataDetPlcySrchExpsDicts": [
    {
      "id": "0ZFxx0000000001AAA",
      "name": "Project Codenames",
      "expressionDictionary": ["Falcon", "Orion", "Atlas"],
      "fileName": "codenames.csv",
      "fileType": "csv",
      "isCaseSensitive": false,
      "delimiter": ",",
      "expressionCount": 3,
      "dataDetectPolicyId": "0XXxx0000000001AAA"
    }
  ]
}
```