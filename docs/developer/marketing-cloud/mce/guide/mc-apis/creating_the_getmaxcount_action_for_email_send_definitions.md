---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d28da4be55e7e14e7fbe5870f85273a9df90961b6e7554eee7da295def785c04
title: Create the GetMaxCount Action for Email Send Definitions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/creating_the_getmaxcount_action_for_email_send_definitions.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/creating_the_getmaxcount_action_for_email_send_definitions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3bf75a3ed87571d67f73eb95f9f55ff759693f3be1e2b1107ce842250f26a4b
products:
  - Marketing Cloud Engagement
---
# Create the GetMaxCount Action for Email Send Definitions

The GetMaxCount action returns the number of rows in the list or data extension that’s specified in an email send definition. This value roughly corresponds to the number of subscribers associated with an email send definition. However, this action doesn’t perform any checks to determine if a subscriber is valid, active, or on a suppression list.

Use this code example as a model for your own sample code. Note that the GetMaxCount action is specified in the Action note in the SOAP request envelope, and the SOAP response envelope contains the count in the Task node.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<SOAP-ENV:Envelope
  xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/"
  xmlns:xsd="http://www.w3.org/2001/XMLSchema"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <SOAP-ENV:Header>
    <wsse:Security
      xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd"
      xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
      <wsu:Timestamp>
        <wsu:Created>2025-03-31T03:05:00Z</wsu:Created>
        <wsu:Expires>2025-03-31T03:10:00Z</wsu:Expires>
      </wsu:Timestamp>
      <wsse:UsernameToken>
        <wsse:Username>XXX</wsse:Username>
        <wsse:Password
          Type="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-username-token-profile-1.0#PasswordText">
            XXX
        </wsse:Password>
        <wsse:Nonce>R89eC5u7P7a9ZtROw3kAWE4CJes=</wsse:Nonce>
        <wsu:Created>2025-03-31T03:05:00Z</wsu:Created>
      </wsse:UsernameToken>
    </wsse:Security>
  </SOAP-ENV:Header>
  <SOAP-ENV:Body>
    <PerformRequestMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <Options />
      <Action>getmaxcount</Action>
      <Definitions>
        <ns1:Definition
          xmlns:ns1="http://exacttarget.com/wsdl/partnerAPI"
          xsi:type="ns1:EmailSendDefinition">
          <ns1:ModifiedDate xsi:nil="true" />
          <ns1:ObjectID>d4cf1d8e-435b-e011-9d80-001cc494c760</ns1:ObjectID>
        </ns1:Definition>
      </Definitions>
    </PerformRequestMsg>
  </SOAP-ENV:Body>
</SOAP-ENV:Envelope>
```

The response contains the attributes shown in this example.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<soap:Envelope
  xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"
  xmlns:wsa="http://schemas.xmlsoap.org/ws/2004/08/addressing"
  xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd"
  xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd"
  xmlns:xsd="http://www.w3.org/2001/XMLSchema"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <soap:Header>
    <wsa:Action>PerformResponse</wsa:Action>
    <wsa:MessageID>urn:uuid:97bfc885-4d3c-4616-957e-5678a2d3e32f</wsa:MessageID>
    <wsa:RelatesTo>urn:uuid:a6243153-d210-4420-9166-206419385729</wsa:RelatesTo>
    <wsa:To>http://schemas.xmlsoap.org/ws/2004/08/addressing/role/anonymous</wsa:To>
    <wsse:Security>
      <wsu:Timestamp wsu:Id="Timestamp-c32dd136-c28c-4cab-8ce7-823352a64579">
        <wsu:Created>2025-03-31T03:05:00Z</wsu:Created>
        <wsu:Expires>2025-03-31T03:10:00Z</wsu:Expires>
      </wsu:Timestamp>
    </wsse:Security>
  </soap:Header>
  <soap:Body>
    <PerformResponseMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <Results>
        <Result>
          <StatusCode>OK</StatusCode>
          <StatusMessage>Task status message holds the requested value.</StatusMessage>
          <Object xsi:type="EmailSendDefinition">
            <ModifiedDate xsi:nil="true" />
            <ObjectID>d4cf1d8e-435b-e011-9d80-001cc494c760</ObjectID>
          </Object>
          <Task>
            <StatusCode>OK</StatusCode>
            <StatusMessage>3</StatusMessage>
          </Task>
        </Result>
      </Results>
      <OverallStatus>OK</OverallStatus>
      <OverallStatusMessage />
      <RequestID>0de9651b-4647-4e9f-9e85-cc4536a75fbb</RequestID>
    </PerformResponseMsg>
  </soap:Body>
</soap:Envelope>
```
