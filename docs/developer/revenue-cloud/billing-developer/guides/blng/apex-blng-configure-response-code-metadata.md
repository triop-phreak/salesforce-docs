---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d2577612e52162b9579b42c9ceae1aaaf641ce820da9de5e588de20c345a56d
title: Configure Response Code Metadata in Your Payment Gateway Package
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/apex-blng-configure-response-code-metadata.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-blng-configure-response-code-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e81d70affa572d23383a4c8e7bd13d5f56ecad04500f06eb7898e70b16a9d9e0
products:
  - Salesforce Billing
---

# Configure Response Code Metadata in Your Payment Gateway Package

Payment gateway packages require a custom metadata type file to communicate with Salesforce Billing. The custom metadata type defines the custom object and fields that the gateway package uses to store request and response information sent from the payment gateway. Your custom metadata type file evaluates the value of your gateway package’s custom gateway field. Then, the file must convert the gateway field to a value that Salesforce Billing sends to the payment transaction’s Status field.

The fields used to store gateway request and response values vary between payment gateway packages. Let’s look at a few examples from the custom metadata created for the AuthorizeDotNet, CyberSource, and Payeezy packages. In each, we provide a recommended metadata name.

|Package|Metadata Name|API Names|Field Labels|
|-------|-------------|---------|------------|
|AuthorizeDotNet|`adnblng__GatewayStatusMApping__mdt`|<ul><li>Response from Gateway</li><li>Additional Gateway Response</li><li>Corresponding Gateway Status</li></ul>|<ul><li>`adnblng_ResponseCode__c`</li><li>`adnblng_ResponseCode2__c`</li><li>`adnblng__GatewayStatus__c`</li></ul>|
|CyberSource|`csblng__GatewayStatusMapping__mdt`|<ul><li>Response from Gateway</li><li>Corresponding Gateway Status</li></ul>|<ul><li>`csblng_ResponseCode__c`</li><li>`csblng__GatewayStatus__c`</li></ul>|
|Payeezy|`pyzblng__GatewayStatusMapping__mdt`|<ul><li>Response from Gateway</li><li>Corresponding Gateway Status</li></ul>|<ul><li>`pyzblng_ResponseCode__c`</li><li>`pyzblng__GatewayStatus__c`</li></ul>|


## Example

Cybersource’s response code 100 represents a successful communication with the payment gateway. Let’s look at a metadata file that evaluates the Cybersource gateway package field `ResponseCode__c` for a value of _100_ and then sets the payment transaction’s status field to Success.


```nolang
<?xml version="1.0" encoding="UTF-8"?>
<CustomMetadata xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema">
    <label>100</label>
    <values>
        <field>ResponseCode__c</field>
        <value xsi:type="xsd:string">100</value>
    </values>
    <values>
        <field>GatewayStatus__c</field>
        <value xsi:type="xsd:string">Success</value>
    </values>
</CustomMetadata>
```


## Example

Some payment gateways return multiple response codes for one gateway transaction. Responses with multiple codes can occur when the gateway processes the transaction successfully but then the customer card provider responds with another value. For example, the AuthorizeDotNet code _I00001_ indicates that the payment gateway successfully processed a request. However, the card provider can then send a response code of _3_, which indicates that the transaction was declined. The provider can also send a response code of _7_, which indicates that the credit card expiration date is invalid. Let’s look at metadata samples for processing _I00001 - 3_ and _I00001 - 7_ respectively.

In this case, we assign _I00001 - 3_ to a Salesforce Billing value of Permanent Fail.


```nolang
<?xml version="1.0" encoding="UTF-8"?>
<CustomMetadata xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema">
<label>I00001-3</label>
     <values>
        <field>ResponseCode__c</field>
        <value xsi:type="xsd:string">I00001</value>
    </values>
    <values>
        <field>ResponseCode2__c</field>
        <value xsi:type="xsd:string">3</value>
    </values>
    <values>
        <field>GatewayStatus__c</field>
        <value xsi:type="xsd:string">PermanentFail</value>
    </values>
</CustomMetadata>
```

In this case, we assign _I00001 - 7_ to a Salesforce Billing value of Decline.


```nolang
<?xml version="1.0" encoding="UTF-8"?>
<CustomMetadata xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema">
<label>I00001-2</label>
     <values>
        <field>ResponseCode__c</field>
        <value xsi:type="xsd:string">I00001</value>
    </values>
    <values>
        <field>ResponseCode2__c</field>
        <value xsi:type="xsd:string">2</value>
    </values>
    <values>
        <field>GatewayStatus__c</field>
        <value xsi:type="xsd:string">Decline</value>
    </values>
</CustomMetadata>
```

