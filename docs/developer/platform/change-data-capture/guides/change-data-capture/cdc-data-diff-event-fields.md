---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3aa71df8f4f25d471f4ccd28469b658842874e10ff49770aabecebb2c1d9125a
title: Data Differences in Event Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-data-diff-event-fields.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-data-diff-event-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dbfc89b8739992256c37629ddc9c4e4a1ccafa2d92f1573d6d33dbc099115692
products:
  - Salesforce Platform
---

# Data Differences in Event Fields

When the updated text field value is sent as a diff, it contains the SHA-256 hash value and data differences in the unified diff format.

The field whose data is sent as a unified diff contains a value in this format.

```nolang
"--- \n+++ <hash_value>\n 
    (Changes)"

```


## Example

In a Pub/Sub API client, the field contains the unified diff value in this format.

```nolang
"<Field_Name>": "--- \n+++ <hash_value>\n 
    (Changes)"
}

```

And the fields whose values are sent as a unified diff are listed in `diffFields` in ChangeEventHeader.

In a Streaming API (CometD) client, the field contains the `diff` subfield, which contains the unified diff value.

```nolang
"<Field_Name>": {
      "diff": "--- \n+++ <hash_value>\n 
               (Changes)"
}

```

This change event is received in a Pub/Sub API client after the Description field with more than 1,000 characters is updated for an account. The Description field contains the hash value after the `+++` prefix followed by the data differences.

```json
{
  "ChangeEventHeader": {
    "entityName": "Account",
    "recordIds": [
      "0015f00002JUWMVAA5"
    ],
    "changeType": "UPDATE",
    "changeOrigin": "com/salesforce/api/soap/60.0;client=SfdcInternalAPI/",
    "transactionKey": "0000654a-b07c-5852-d65f-47dc5ecd631d",
    "sequenceNumber": 1,
    "commitTimestamp": 1714149392000,
    "commitNumber": 1100583868458,
    "commitUser": "0055f000005mc66AAA",
    "nulledFields": [],
    "diffFields": [
      "0x010000"
    ],
    "changedFields": [
      "0x410000"
    ]
  },
  "Name": null,
  "Type": null,
  "ParentId": null,
  "BillingAddress": null,
  "ShippingAddress": null,
  "Phone": null,
  "Fax": null,
  "AccountNumber": null,
  "Website": null,
  "Sic": null,
  "Industry": null,
  "AnnualRevenue": null,
  "NumberOfEmployees": null,
  "Ownership": null,
  "TickerSymbol": null,
  "Description": "--- \n+++ 682b8747ccdb93b546e7bbe479b27d26ec7c38ccabb76cdd8308c6595492bffc\n@@ -2,1 +2,1 @@\n-Business applications are moving to the cloud. It’s not just a fad—the shift from traditional software models to the Internet has steadily gained momentum over the last 10 years.\n+Business apps are moving to the cloud. It’s not just a fad—the shift from traditional software models to the Internet has steadily gained momentum over the last 10 years.\n@@ -7,1 +7,1 @@\n-As cloud computing grows in popularity, thousands of companies are simply rebranding their non-cloud products and services as “cloud computing.” Always dig deeper when evaluating cloud offerings.\n+As cloud computing grows in popularity, thousands of companies are simply rebranding their non-cloud products and services as “cloud computing.” Always dig deeper when evaluating cloud offerings. And keep in mind that if you have to buy and manage hardware and software, what you’re looking at isn’t really cloud computing but a false cloud.",
  "Rating": null,
  "Site": null,
  "OwnerId": null,
  "CreatedDate": null,
  "CreatedById": null,
  "LastModifiedDate": 1714149392000,
  "LastModifiedById": null,
  "Jigsaw": null,
  "JigsawCompanyId": null,
  "CleanStatus": null,
  "AccountSource": null,
  "DunsNumber": null,
  "Tradestyle": null,
  "NaicsCode": null,
  "NaicsDesc": null,
  "YearStarted": null,
  "SicDesc": null,
  "DandbCompanyId": null,
  "OperatingHoursId": null,
  "CustomerPriority__c": null,
  "SLA__c": null,
  "Active__c": null,
  "NumberofLocations__c": null,
  "UpsellOpportunity__c": null,
  "SLASerialNumber__c": null,
  "SLAExpirationDate__c": null
}
```

The updates made to the diff field are the following.

-   In the paragraph starting with “Business applications,” the word “applications” was replaced with “apps.”
-   In the paragraph starting with “As cloud computing grows,”, one sentence was appended at the end of the paragraph: “And keep in mind that if you have to buy and manage hardware and software, what you’re looking at isn’t really cloud computing but a false cloud.”

This event for the account creation shows the original and full values in the Description field before it was updated. If you generate the SHA-256 hash on the full value, you get the same value sent in the account update event (`682b8747ccdb93b546e7bbe479b27d26ec7c38ccabb76cdd8308c6595492bffc`).

```json
{
  "ChangeEventHeader": {
    "entityName": "Account",
    "recordIds": [
      "0015f00002JUWMVAA5"
    ],
    "changeType": "CREATE",
    "changeOrigin": "com/salesforce/api/soap/60.0;client=SfdcInternalAPI/",
    "transactionKey": "0000653e-941c-2eab-33e9-5459293f4b89",
    "sequenceNumber": 1,
    "commitTimestamp": 1714149340000,
    "commitNumber": 1100583170994,
    "commitUser": "0055f000005mc66AAA",
    "nulledFields": [],
    "diffFields": [],
    "changedFields": []
  },
  "Name": "Acme",
  "Type": null,
  "ParentId": null,
  "BillingAddress": null,
  "ShippingAddress": null,
  "Phone": null,
  "Fax": null,
  "AccountNumber": null,
  "Website": null,
  "Sic": null,
  "Industry": null,
  "AnnualRevenue": null,
  "NumberOfEmployees": null,
  "Ownership": null,
  "TickerSymbol": null,
  "Description": "Everyone is talking about “the cloud.” But what does it mean?\r\nBusiness applications are moving to the cloud. It’s not just a fad—the shift from traditional software models to the Internet has steadily gained momentum over the last 10 years.\r\nCloud computing: a better way\r\nWith cloud computing, you eliminate headaches because you’re not managing hardware and software—that’s the responsibility of an experienced vendor like Salesforce. The shared infrastructure means it works like a utility: you only pay for what you need, upgrades are automatic, and scaling up or down is easy.\r\nCloud-based apps can be up and running in days or weeks, and they cost less. With a cloud app, you just open a browser, log in, customize the app, and start using it.\r\nBusinesses are running all kinds of apps in the cloud, like customer relationship management (CRM), HR, accounting, and much more. Some of the world’s largest companies moved their applications to the cloud with Salesforce after rigorously testing the security and reliability of our infrastructure.\r\nAs cloud computing grows in popularity, thousands of companies are simply rebranding their non-cloud products and services as “cloud computing.” Always dig deeper when evaluating cloud offerings.",
  "Rating": null,
  "Site": null,
  "OwnerId": "0055f000005mc66AAA",
  "CreatedDate": 1714149340000,
  "CreatedById": "0055f000005mc66AAA",
  "LastModifiedDate": 1714149340000,
  "LastModifiedById": "0055f000005mc66AAA",
  "Jigsaw": null,
  "JigsawCompanyId": null,
  "CleanStatus": "Pending",
  "AccountSource": null,
  "DunsNumber": null,
  "Tradestyle": null,
  "NaicsCode": null,
  "NaicsDesc": null,
  "YearStarted": null,
  "SicDesc": null,
  "DandbCompanyId": null,
  "OperatingHoursId": null,
  "CustomerPriority__c": null,
  "SLA__c": null,
  "Active__c": null,
  "NumberofLocations__c": null,
  "UpsellOpportunity__c": null,
  "SLASerialNumber__c": null,
  "SLAExpirationDate__c": null
}
```

