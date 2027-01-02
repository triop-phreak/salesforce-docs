---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66c2afccbc597c277d781439babfcca84f1e7b2df7a0ac27625178a02dafc08f
title: LimitInfoHeader
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/header/sforce-api-header-limitinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-header-limitinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 569b1e1c5ef7a7dccd2aac33ac71ca4972d5aa5ecea82128e0a96b4eed956c65
products:
  - Salesforce Platform
---

# LimitInfoHeader

A response header returned from calls to SOAP API. This header returns limit information for the organization. Use this header to monitor your API limits as you make calls against the organization.

## API Calls

All calls, except for [`login()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-login.md).

## Fields

### `current`

**Type:** long

**Description:** The number of calls for the specified limit type that have already been used in the organization.

### `limit`

**Type:** long

**Description:** The organization’s limit for the specified limit type.

### `type`

**Type:** string

**Description:** The type of limit information specified in the header.

- `API REQUESTS`— the daily API usage for the organization against which the call was made.

## Sample Code

This example shows a response to a SOAP request for a Merchandise record. The `LimitInfoHeader` contains the API usage information for the organization.

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
    xmlns="urn:partner.soap.sforce.com" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    xmlns:sf="urn:sobject.partner.soap.sforce.com">
    <soapenv:Header>
        <LimitInfoHeader>
            <limitInfo>
                <current>5</current>
                <limit>100000</limit>
                <type>API REQUESTS</type>
            </limitInfo>
    </soapenv:Header>
    <soapenv:Body>
        <queryResponse>
            <result xsi:type="QueryResult">
                <done>true</done>
                <queryLocator xsi:nil="true"/>
                <records xsi:type="sf:sObject">
                    <sf:type>dev_ns__Merchandise__c</sf:type>
                    <sf:Id>a00D0000008pQSNIA2</sf:Id>
                    <sf:dev_ns__Description__c>Phone Case for iPhone
                        4/4S</sf:dev_ns__Description__c>
                    <sf:dev_ns__Price__c>16.99</sf:dev_ns__Price__c>
                    <sf:dev_ns__Stock_Price__c>12.99</sf:dev_ns__Stock_Price__c>
                    <sf:dev_ns__Total_Inventory__c>108.0</sf:dev_ns__Total_Inventory__c>
                    <sf:Id>a00D0000008pQSNIA2</sf:Id>
                </records>
                <size>1</size>
            </result>
        </queryResponse>
    </soapenv:Body>
</soapenv:Envelope>

```
