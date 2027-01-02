---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c5f5fc7008e9c6e482de2cda224a4fdb1ef94f089ac092dbc8d50d6ddf4adce
title: Add Subscribers to a List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/adding_subscribers_to_a_list.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/adding_subscribers_to_a_list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 347a80570055958284792a7144e85a369f910196619c99db3fb0515071807d61
products:
  - Marketing Cloud Engagement
---
# Add Subscribers to a List

You can use SOAP API to add subscribers to a subscriber, publication, or suppression list. You can add a subscriber to a list when you create their subscriber record, or you can update an existing subscriber to add them to a list.

If your use case requires you to add a batch of subscribers to a list, start by performing an `Update` operation. After that, perform a `Create` operation to create the contacts that weren’t found during the `Update` operation.

## Sample SOAP Envelopes

Use these sample SOAP envelopes as guidelines for creating requests that suit your use case.

### Create a Subscriber and Add to List

This example shows how to create a subscriber and add that subscriber to a list.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<s:Envelope
    xmlns:s="http://www.w3.org/2003/05/soap-envelope"
    xmlns:a="http://schemas.xmlsoap.org/ws/2004/08/addressing"
    xmlns:u="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
    <s:Header>
        <a:Action s:mustUnderstand="1">Create</a:Action>
        <a:To s:mustUnderstand="1">
            https://YOUR_SUBDOMAIN.soap.marketingcloudapis.com/Service.asmx
        </a:To>
        <fueloauth xmlns="http://exacttarget.com">YOUR_ACCESS_TOKEN</fueloauth>
    </s:Header>
    <s:Body
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xmlns:xsd="http://www.w3.org/2001/XMLSchema">
        <CreateRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
            <Objects xsi:type="Subscriber">
                <CustomerKey>dangelo.cunningham@example.com</CustomerKey>
                <EmailAddress>dangelo.cunningham@example.com</EmailAddress>
                <Lists>
                    <ID>99887766</ID>
                </Lists>
                <Attributes>
                    <Name>First Name</Name>
                    <Value>D'Angelo</Value>
                </Attributes>
                <Attributes>
                    <Name>Last Name</Name>
                    <Value>Cunningham</Value>
                </Attributes>
                <Attributes>
                    <Name>Company</Name>
                    <Value>DreamHouse Realty</Value>
                </Attributes>
            </Objects>
        </CreateRequest>
    </s:Body>
</s:Envelope>
```

The body of the SOAP response contains information about the subscriber that you created and the list that they were added to.

```xml
<soap:Body>
    <CreateResponse xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <Results>
        <StatusCode>OK</StatusCode>
        <StatusMessage>Created Subscriber.</StatusMessage>
        <OrdinalID>0</OrdinalID>
        <NewID>1106974556</NewID>
        <Object xsi:type="Subscriber">
          <PartnerKey xsi:nil="true" />
          <ID>1106974556</ID>
          <ObjectID xsi:nil="true" />
          <CustomerKey>dangelo.cunningham@example.com</CustomerKey>
          <EmailAddress>dangelo.cunningham@example.com</EmailAddress>
          <Attributes>
            <Name>First Name</Name>
            <Value>D'Angelo</Value>
          </Attributes>
          <Attributes>
            <Name>Last Name</Name>
            <Value>Cunningham</Value>
          </Attributes>
          <Attributes>
            <Name>Company</Name>
            <Value>DreamHouse Realty</Value>
          </Attributes>
          <Lists>
            <PartnerKey xsi:nil="true" />
            <ID>99887766</ID>
            <ObjectID xsi:nil="true" />
          </Lists>
        </Object>
      </Results>
      <RequestID>2206d1db-0629-4a9d-8529-8036c06943a9</RequestID>
      <OverallStatus>OK</OverallStatus>
    </CreateResponse>
  </soap:Body>
```

### Add Existing Subscriber to a List

Add an existing subscriber to a list by updating the subscriber record. This sample request updates the `List.ID` property for a specified contact.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<s:Envelope
    xmlns:s="http://www.w3.org/2003/05/soap-envelope"
    xmlns:a="http://schemas.xmlsoap.org/ws/2004/08/addressing"
    xmlns:u="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
    <s:Header>
        <a:Action s:mustUnderstand="1">Update</a:Action>
        <a:To s:mustUnderstand="1">
            https://YOUR_SUBDOMAIN.soap.marketingcloudapis.com/Service.asmx
        </a:To>
        <fueloauth xmlns="http://exacttarget.com">YOUR_ACCESS_TOKEN</fueloauth>
    </s:Header>
    <s:Body
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xmlns:xsd="http://www.w3.org/2001/XMLSchema">
        <UpdateRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
            <Objects xsi:type="Subscriber">
                <CustomerKey>dangelo.cunningham@example.com</CustomerKey>
                <Lists>
                    <ID>33445566</ID>
                </Lists>
            </Objects>
        </UpdateRequest>
    </s:Body>
</s:Envelope>
```

The response body includes information about the updated subscriber.

```xml
<soap:Body>
    <UpdateResponse xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <Results>
        <StatusCode>OK</StatusCode>
        <StatusMessage>Updated Subscriber.</StatusMessage>
        <OrdinalID>0</OrdinalID>
        <Object xsi:type="Subscriber">
          <PartnerKey xsi:nil="true" />
          <ID>1234567890</ID>
          <ObjectID xsi:nil="true" />
          <CustomerKey>dangelo.cunningham@example.com</CustomerKey>
          <Lists>
            <PartnerKey xsi:nil="true" />
            <ID>33445566</ID>
            <ObjectID xsi:nil="true" />
          </Lists>
        </Object>
      </Results>
      <RequestID>94e3b699-0501-443a-82e0-c717154f5c1d</RequestID>
      <OverallStatus>OK</OverallStatus>
    </UpdateResponse>
  </soap:Body>
```
