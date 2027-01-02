---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78a2cde86a2e529b83cafaa8b4845ca8e7e64685388fbfff84395e0e6ef48028
title: Marketing Cloud Engagement for Appexchange API Guide
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/exacttarget_for_appexchange_api_guide.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/exacttarget_for_appexchange_api_guide.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74db58460aefbc3e550d25c92df413888a5e566614ab2120b125c392cfa43b47
products:
  - Marketing Cloud Engagement
---
# Marketing Cloud Engagement for Appexchange API Guide

This guide presents the details needed to use the capabilities of Marketing Cloud Engagement for AppExchange via a SOAP (Simple Object Access Protocol) web service in your business application.

## Prerequisites

To begin to use these capabilities, your account must be fully configured for Marketing Cloud Engagement for AppExchange.

## About Marketing Cloud Engagement for AppExchange

The Marketing Cloud Engagement for AppExchange API enables email to be sent to Salesforce.com reports, campaigns, contacts, or leads using a SOAP web service. The Marketing Cloud Engagement for AppExchange API web service supports many business scenarios. The architecture of the web service allows multiple send requests in a single call. Additionally, a send can consist of many Salesforce entities.

Some use cases for this feature include:

- A custom landing page that sends an individual confirmation email to a Salesforce.com Lead or Contact
- A Salesforce.com workflow that sends individual email based on Salesforce.com data events
- Sending mass email to one or many Salesforce.com Campaigns or Reports on a recurring basis triggered from an external application
- An application that creates a Marketing Cloud Engagement email based on Salesforce templates and sends the email to Salesforce.com entities.

## Accessing the Integration Framework Web Service

To access Marketing Cloud Engagement for AppExchange web service, contact your Account Executive to configure your account and create a service user. A service user has a combination of user permissions and user settings. A user in your account is given permissions to access the web service and has the API User setting checked. Users who have the API User setting checked aren’t subject to the account’s security settings.

### WSDL File

Use the correct address for your Marketing Cloud Engagement instance and contact your Account Executive if you have any questions regarding which WSDL file to use. This table lists Marketing Cloud Engagement for Appexchange WSDL URLs.

| Instance    | WSDL URL                                             |
| ----------- | ---------------------------------------------------- |
| S1 Instance | https://etappx.exacttarget.com/etframeworksf.wsdl    |
| S4 Instance | https://etappx.s4.exacttarget.com/etframeworksf.wsdl |
| S6 Instance | https://etappx.s6.exacttarget.com/etframeworksf.wsdl |
| S7 Instance | https://etappx.s7.exacttarget.com/etframeworksf.wsdl |

These files define the objects and calls exposed to SOAP clients.

### Security

Authenticating to the Integration Framework requires passing a WS-Security 1.0 security token in the SOAP header.

## Developing for the Marketing Cloud Engagement for AppExchange API

This sample code demonstrates how to send to a single Salesforce Lead.

```xml
<Envelope xmlns="http://schemas.xmlsoap.org/soap/envelope/"
          xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <Header>
    <fueloauth>YOUR_ACCESS_TOKEN</fueloauth>
  </Header>
  <Body>
    <CreateRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <Options/>
      <Objects xsi:type="SalesforceSend">
        <PartnerKey xsi:nil="true"/>
        <ObjectID xsi:nil="true"/>
        <Email>
          <PartnerKey xsi:nil="true"/>
          <ID>123456</ID>
          <ObjectID xsi:nil="true"/>
        </Email>
        <FromAddress>jdoe@example.com</FromAddress>
        <FromName>MAC</FromName>
        <Targets>
          <PartnerKey xsi:nil="true"/>
          <ObjectID>123456789abc</ObjectID>
          <ObjectType>Lead</ObjectType>
        </Targets>
      </Objects>
    </CreateRequest>
  </Body>
</Envelope>
```
