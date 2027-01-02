---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b55d978da74708ca1b84064a6062e6f24d58aa31911299460139bec684127ea
title: Start an Email Send Definition Test Send
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/starting_an_email_send_definition_test_send.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/starting_an_email_send_definition_test_send.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c3b22fe444dc320ffd8c1e65515fd5df2ad51f7523d4bcc4a81686ab783b076
products:
  - Marketing Cloud Engagement
---
# Start an Email Send Definition Test Send

This page contains information about starting a test send using an email send definition.

## What is an Email Send Definition Test Send

An email send definition test send allows you to see the results of an email message sent via an email send definition before sending it to a larger subscriber audience.

You can conduct a test send using the SOAP API or include AMPscript as part of your email send definition to create a test send for that email send definition.The sample code on this page is equivalent to clicking the **Test Send** button in email send definition. This sends the designated email to the test audience designated in the email send definition. You need a test audience defined in addition to the send audience for this code to work.Not all sendable objects can be used for test sends.

## Why Start an Email Send Definition Test Send

This test lets you evaluate and modify your message as necessary before sending it to the intended recipients.

## How to Start an Email Send Definition Test Send

Use the sample code below as a model for your own code to build the test send. The first SOAP envelope creates the email send definition, while the second SOAP envelope performs the test itself. Note that you need the IsTestObject property set to **true** in order to conduct the test send. Once you have completed this step, you can start the test.

```xml
<Envelope xmlns="http://schemas.xmlsoap.org/soap/envelope/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
<Header>
    <fueloauth>YOUR_ACCESS_TOKEN</fueloauth>
</Header>
<Body>
    <CreateRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
        <Options/>
        <Objects xsi:type="EmailSendDefinition">
            <PartnerKey xsi:nil="true"/>
            <ModifiedDate xsi:nil="true"/>
            <ObjectID xsi:nil="true"/>
            <Name>zzzszz1sddd</Name>
            <CustomerKey>zzzszz1sddd</CustomerKey>
            <SendClassification>
                <PartnerKey xsi:nil="true"/>
                <ModifiedDate xsi:nil="true"/>
                <ObjectID xsi:nil="true"/>
                <CustomerKey>312</CustomerKey>
            </SendClassification>
            <SendDefinitionList>
                <PartnerKey xsi:nil="true"/>
                <ModifiedDate xsi:nil="true"/>
                <ObjectID xsi:nil="true"/>
                <CustomObjectID>6ab6b991-18a8-e011-a29b-001cc494c760</CustomObjectID>
                <DataSourceTypeID>CustomObject</DataSourceTypeID>
            </SendDefinitionList>
            <SendDefinitionList>
                <PartnerKey xsi:nil="true"/>
                <ModifiedDate xsi:nil="true"/>
                <ObjectID xsi:nil="true"/>
                <CustomObjectID>6ab6b991-18a8-e011-a29b-001cc494c760</CustomObjectID>
                <DataSourceTypeID>CustomObject</DataSourceTypeID>
                <IsTestObject>true</IsTestObject>
            </SendDefinitionList>
            <Email>
                <PartnerKey xsi:nil="true"/>
                <ModifiedDate xsi:nil="true"/>
                <ID>298</ID>
                <ObjectID xsi:nil="true"/>
            </Email>
        </Objects>
    </CreateRequest>
</Body>
</Envelope>
<Envelope xmlns="http://schemas.xmlsoap.org/soap/envelope/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
<Header>
    <fueloauth>YOUR_ACCESS_TOKEN</fueloauth>
</Header>
<Body>
<PerformRequestMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
<Action>test</Action>
<Definitions>
    <Definition xsi:type="EmailSendDefinition">
    <CustomerKey>zzzszz1sddd</CustomerKey>
    </Definition>
</Definitions>
</PerformRequestMsg>
</Body>
</Envelope>

```

### How to Start an Email Send Definition Test Send Using AMPscript

Use the sample code below as a model to create your own calls.

#### Sample AMPscript Call

Use the sample AMPscript call below to start a test send using an email send definition:

`SET @statcode = InvokePerform(@esd,"test",@statusperform)`

#### Parameter and Return Value Descriptions

The sample AMPscript call uses the following variables:

- @esd - The API object to be performed (in this case, the EmailSendDefinition object)
- "test" - The action to be performed (in this case, "test" refers to starting a test send)
- @statusperform - The output parameter that returns the API status message
- @statcode - The return value of the InvokePerform function (in this case, the API status code)

You can control whether the call to an email send definition is a test send or a regular send by changing the action in the call. If you specify "test", the call goes out as a test send. If you specify "start", the call goes out as a regular send.

## Related Items

- [Ampscript Guide](https://developer.salesforce.com/docs/marketing/marketing-cloud/mc-programmatic-content/programmatic-content-overview.md)
- [Start an Email Send Definition](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/starting_an_email_send_definition.md)
