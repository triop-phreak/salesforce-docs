---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d08c66a4bbd7948a01ca3c6df919e033f972efc8691b1041d80335bbbcc4ed4a
title: DRsaveStripeCustomer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-drsavestripecustomer.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-drsavestripecustomer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7deb02678cb3a5d35b2304daa702b1efea29107afd0afbfeb9918913c6287d2f
products:
  - Media
---

# DRsaveStripeCustomer

This Omnistudio Data Mapper saves a payment method in the Salesforce org.

## Sample Input


```nolang
{
  "AccountId": "0014W00002AGmzOQAT",
  "PaymentCustomerId": "cus_IXlzqDEBvtmuq4"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|AccountId|Required|
|PaymentCustomerId|Required|

## Sample Output


```nolang
1- vlocity_cmt__PaymentMethod__c: a3Q4W000000gYFMUA2
	


```

## Called By

-   Workflow: New User Onboarding


    -   LWC: VplS360AccountSignup


        -   Integration Procedure: VPL360_CreateStripeCustomer


