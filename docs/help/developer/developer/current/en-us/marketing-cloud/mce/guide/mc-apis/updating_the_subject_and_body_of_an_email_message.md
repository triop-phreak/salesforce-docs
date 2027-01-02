---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1764df4e3cc64ea2db10103d8f527859cd50145f18a9f74e4c230016ea511a9f
title: Update the Subject and Body of an Email Message
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/updating_the_subject_and_body_of_an_email_message.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/updating_the_subject_and_body_of_an_email_message.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0187479240fd12eb59edebdd996c849e9319352829bee099901ccb89d8bb1595
products:
  - Marketing Cloud Engagement
---
# Update the Subject and Body of an Email Message

Marketing Cloud Engagement has a new model for storing, finding, managing, creating, sharing, and distributing all content-related objects. Access the objects created with the new Content Builder tools using the REST API. Your existing SOAP API integrations only function with the Classic tools.

This page contains information about updating the subject line and body of an email message via the SOAP API.

## Why Update the Subject and Body of an Email Message

Using the information in this document, you can update your email messages to contain any changes or updates you may require. Using the SOAP API allows you to update this information programmatically and avoid manual contact with your code.

## How toUpdate the Subject and Body of an Email Message

Use the sample code below as a model for your own call.

### Sample SOAP Envelope

```xml
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
<soapenv:Header>
      <wsse:Security soapenv:mustUnderstand="1" xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd">
         <wsse:UsernameToken wsu:Id="UsernameToken-8891751" xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
            <wsse:Username>XXXXX</wsse:Username>
            <wsse:Password Type="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-username-token-profile-1.0#PasswordText">XXXXX</wsse:Password>
         </wsse:UsernameToken>
      </wsse:Security>
   </soapenv:Header>
   <soapenv:Body>
      <UpdateRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
         <Options/>
         <Objects xsi:type="ns1:Email" xmlns:ns1="http://exacttarget.com/wsdl/partnerAPI">
            <ID>12345</ID>
            <Subject>UPDATED SUBJECT LINE</Subject>
            <HTMLBody><![CDATA[<html><body><table><tr><td>UPDATED BODY CONTENT</td></tr></table></br><a href="http://www.example.com">UPDATED BODY LINK<a/></br>ADDITIONAL UPDATED BODY CONTENT</body></html>]]></HTMLBody>
         </Objects>
      </UpdateRequest>
   </soapenv:Body>
</soapenv:Envelope>

```

## See Also

[REST API](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/content-api.md)
