---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45ca882465fee067d81f550830829acde730a6f612c86a8f1c2a98972a36c4d1
title: vpls360Csr-FormatProductList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpls360csr-formatproductlist.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-formatproductlist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7397dc12d3bc76034e323f0f0017f9fd30b4b84faaec4a5931b6b26ca8af3b1c
products:
  - Media
---

# vpls360Csr-FormatProductList

This Omnistudio Data Mapper is used in the agent console to format or transform the product list in the change base pack flow.

## Sample Input


```nolang
{
  "records": [
    {
      "vlocity_cmt__RecurringPrice__c": {
        "label": "Recurring Price",
        "value": 0
      },
      "Id": {
        "label": "Price Book Entry ID",
        "value": "01u4W000009znoaQAA"
      },
      "IsActive": {
        "label": "Active",
        "value": true
      },
      "Name": {
        "label": "Product Name",
        "value": "Test-Product"
      },
      "Product2": {
        "vlocity_cmt__GlobalGroupKey__c": "dd577312-39be-f39d-c06e-04a47be71d61",
        "vlocity_cmt__IsConfigurable__c": false,
        "vlocity_cmt__SellingStartDate__c": "2020-07-19T18:30:00.000+0000",
        "vlocity_cmt__SpecificationType__c": "Product",
        "vlocity_cmt__SubType__c": "ADD-ON",
        "vlocity_cmt__Type__c": "SPORTS",
        "vlocity_cmt__VersionLabel__c": "V1",
        "Description": "Watch Cricket World Cup",
        "Id": "01t4W00000BwmtVQAR",
        "Name": "Play Cricket World Cup",
        "RecordTypeId": "0124W000001HALSQA4",
        "attributes": {
          "type": "Product2",
          "url": "/services/data/v50.0/sobjects/Product2/01t4W00000BwmtVQAR"
        }
      },
      "Product2Id": {
        "label": "Product ID",
        "value": "01t4W00000BwmtVQAR"
      },
      "ProductCode": {
        "label": "Product Code",
        "value": "VPL-PlayCricketWorldCup"
      },
      "SellingPeriod": "Present",
      "UnitPrice": {
        "label": "List Price",
        "value": "0.00"
      }
    }
  ]
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|records|Required|

## Sample Output


```nolang
{
  "Product": [
    {
      "UnitPrice": "0.00",
      "ProductCode": "Test-Product",
      "Type": "None",
      "SubType": "None",
      "Id": "01t4W00000BgMN7QAN",
      "Name": "Test-Product",
      "IsActive": true,
      "PriceBookEntryId": "01u4W000009znoaQAA",
      "RecurringPrice": 0
    },
    {
      "UnitPrice": "0.00",
      "ProductCode": "VPL-Play",
      "Type": "PACKAGE",
      "SubType": "BASE",
      "Id": "01t4W00000BwmtLQAR",
      "Description": "An extensive amount of the most popular channels that people love.",
      "Name": "Play",
      "IsActive": true,
      "PriceBookEntryId": "01u4W00000ALFWhQAP",
      "RecurringPrice": "$15"
    }
  ]
}
```

## Called By

-   Workflow: Agent console Change Base Package


    -   Omniscript: vpls360csrChangeBasePackage


        -   Integration Procedure: VPL360_CsrBasepackretrieve


