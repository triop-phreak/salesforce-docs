---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 543cad1eea576fad06de564de9153be039a46673c3a5b40cfc1c4025101f256d
title: Quick Start
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/api-rest-managed-pkg/quickstart/quick-start.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/quick-start.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 065f1f6ba818f3ac777d4dd6c49e2c36fd8461f7f9f760e6d9b8481dc1aa8e6c
products:
  - Industry Solutions
---

# Quick Start

Review this short demonstration of how the Industries REST API works.

A basic Industries REST API request has this format.



```nolang
/services/apexrest/package namespace/current version/resource name/optional parameters
```

The `package namespace` value is omitted for orgs that don’t use a namespace. If you don’t know whether your org has a namespace, here’s [how to check](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/namespaces.md).

For example, this GET request returns all individuals in the org.



```nolang
/services/apexrest/org1_gs0/v1/individual/
```

Here’s the response with three records returned, with most values omitted for readability.



```nolang
{
  "statusCode" : 3,
  "responseBody" : {
    "nextRecordUrl" : null,
    "individuals" : {
      "001B000000AXnplIAD1454697446538" : {
        "org1_gs0__birthdate__c" : "None ,",
        [Values omitted]
        "isdeleted" : false
      },
      "001B000000AXncDIAT1454697283406" : {
        "org1_gs0__birthdate__c" : "None ,",
        [Values omitted]
        "isdeleted" : false
      },
      "001B000000AXnQ2IAL1454697097426" : {
        "org1_gs0__birthdate__c" : "None ,",
        [Values omitted]
        "isdeleted" : false
      }
    }
  },
  "message" : " Number of Individuals retrieved: 3"
}
```

You can retrieve up to 200 records at once. If there are more than 200 records, the `nextRecordUrl` value shows the limit used and the offset to the next batch of records. For example, if this request had returned 200 records and more records were available, the next record value would be `"nextRecordUrl" : "/v1/individual/?limit=200&offset=200"`.
