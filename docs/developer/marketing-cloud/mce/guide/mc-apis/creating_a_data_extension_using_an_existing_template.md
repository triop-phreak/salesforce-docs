---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd48c1334c348647168aa193433919b8503c2680c13d157ea82aeaae88167f10
title: Create a Data Extension Using an Existing Template
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/creating_a_data_extension_using_an_existing_template.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/creating_a_data_extension_using_an_existing_template.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 968a5ec522b25f1b71cfd405670e4d6c5f3a8df8193eee8e4f3b15346dd9139d
products:
  - Marketing Cloud Engagement
---
# Create a Data Extension Using an Existing Template

This page contains information about creating a data extension using an existing data extension template.

## Why Create a Data Extension Using an Existing Template

Because the data extension templates already exist, you can easily create the data extension for a specified use without outlining every necessary column and specification. This speeds your development time and ensures all correct information makes it into your data extension.

## How to Create a Data Extension Using an Existing Template

Use the sample code below as a model for your own API call. Use the following SOAP envelope to retrieve all data extension templates available to your account:

### Sample SOAP Envelope - Retrieve Available Data Extension Templates

```
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
   <soapenv:Header>
      <wsse:Security soapenv:mustUnderstand="1" xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd">
         <wsse:UsernameToken wsu:Id="UsernameToken-11893489" xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
            <wsse:Username>www</wsse:Username>
            <wsse:Password Type="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-username-token-profile-1.0#PasswordText">www</wsse:Password>
         </wsse:UsernameToken>
      </wsse:Security>
   </soapenv:Header>
   <soapenv:Body>
      <RetrieveRequestMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
         <RetrieveRequest>
            <ObjectType>DataExtensionTemplate</ObjectType>
            <Properties>ObjectID</Properties>
            <Properties>CustomerKey</Properties>
            <Properties>Name</Properties>
            <Properties>CreatedDate</Properties>
            <Properties>ModifiedDate</Properties>
            <Properties>Client.ID</Properties>
            <Properties>Description</Properties>
            <Properties>IsSendable</Properties>
            <Properties>IsTestable</Properties>
            <Properties>SendableCustomObjectField</Properties>
            <Properties>SendableSubscriberField</Properties>
            <Properties>DataRetentionPeriodLength</Properties>
            <Properties>DataRetentionPeriodUnitOfMeasure</Properties>
            <Properties>RowBasedRetention</Properties>
            <Properties>ResetRetentionPeriodOnImport</Properties>
            <Properties>DeleteAtEndOfRetentionPeriod</Properties>
            <Properties>RetainUntil</Properties>
         </RetrieveRequest>
      </RetrieveRequestMsg>
   </soapenv:Body>
</soapenv:Envelope>
```

### Sample SOAP Envelope - Create a Data Extension from a Template

This SOAP envelope creates a data extension using the TriggeredSendDataExtension envelope.

```
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
    <soapenv:Header>
        <wsse:Security soapenv:mustUnderstand="1" xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd">
            <wsse:UsernameToken wsu:Id="UsernameToken-5501096" xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
                <wsse:Username>XXX</wsse:Username>
                <wsse:Password Type="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-username-token-profile-1.0#PasswordText">XXX</wsse:Password>
            </wsse:UsernameToken>
        </wsse:Security>
    </soapenv:Header>
    <soapenv:Body>
        <CreateRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
            <Options />
            <Objects xsi:type="ns1:DataExtension" xmlns:ns1="http://exacttarget.com/wsdl/partnerAPI">
                <Name>FromAPI_3</Name>
                <SendableDataExtensionField>
                    <Name>EmailAddress</Name>
                    <FieldType>Text</FieldType>
                </SendableDataExtensionField>
                <SendableSubscriberField>
                    <Name>EmailAddress</Name>
                    <Value />
                </SendableSubscriberField>
                <Template>
                    <ObjectID>123456</ObjectID>
                </Template>
                <Fields>
                    <Field>
                        <CustomerKey>Namet_Key</CustomerKey>
                        <Name>Name</Name>
                        <FieldType>Text</FieldType>
                    </Field>
                    <Field>
                        <CustomerKey>HTMLContent_Key</CustomerKey>
                        <Name>HTMLContent</Name>
                        <MaxLength>4000</MaxLength>
                    </Field>
                </Fields>
            </Objects>
        </CreateRequest>
    </soapenv:Body>
</soapenv:Envelope>
```

While you can create a data extension with an external key larger than 36 characters, doing so may cause problems when using the data extension in conjunction with other processes (especially if working with the UI, which truncates the external key to the first 36 characters). Be sure to limit your data extension external keys to 36 characters to help ensure all further processes function correctly.
