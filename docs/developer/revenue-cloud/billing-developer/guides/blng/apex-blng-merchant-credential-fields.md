---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7fd89e1b8d44e4014bfd4717ddd3de80e31f4bc6f80061e4e9fa092b74a86fd5
title: Merchant Credential Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/apex-blng-merchant-credential-fields.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-merchant-credential-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 944f4cb5f36097f3abf1461d5aa27ce915a3333c32991bb24d55ee005058889d
products:
  - Salesforce Billing
---

# Merchant Credential Fields

Each payment gateway package installs merchant credential fields on the Salesforce Billing payment gateway object. You can use these fields to provide merchant information when making a transaction request to the payment gateway.

|Attribute Name|API Name|Required|Type|
|--------------|--------|--------|----|
|APILoginId|adnblng__APILoginId__c|No|Text|
|APITransactionKey|adnblng__APITransactionKey__c|No|Text|
|TestMode|adnblng__TestMode__c|No|Checkbox|

|Attribute Name|API Name|Required|Type|
|--------------|--------|--------|----|
|Merchant ID|csblng__MerchantId__c|No|Text|
|Merchant Reference|csblng__MerchantReference__c|No|Text|
|Test Mode|csblng__TestMode__c|No|Checkbox|
|Transaction Security Key|csblng__TransactionSecurityKey__c|No|Text|

|Attribute Name|API Name|Required|Type|
|--------------|--------|--------|----|
|APIKey|pzyblng__APIKey__c|No|Text|
|APILoginId|pyzblng__APILoginId__c|No|Text|
|APISecret|pyzblng__APISecret__c|No|Text|
|APITransactionKey|pyzblng__APITransactionKey__c|No|Text|
|Enable User Identification|pyzblng__EnableUserIdentification__c|No|Checkbox|
|JSSecurityKey|pyzblng__JSSecurityKey__c|No|Text|
|TestMode|pyzblng__TestMode__c|No|Text|
|Token|pyzblng__Token__c|No|Text|
|TransarmorToken|pyzblng__TransarmorToken__c|No|Text|

