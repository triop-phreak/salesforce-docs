---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6d33eb3666d8d5b19a478cc779eb36bb8c2bbcb553695781c254dd2d85f5551
title: Add Subscribers to a Lock and Publish Account
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/adding_subscribers_to_a_lock_and_publish_account.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/adding_subscribers_to_a_lock_and_publish_account.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a29320aac33698b348da9eaee26f502d72e0209b4ad35c75f386a2a7a3a40a6
products:
  - Marketing Cloud Engagement
---
# Add Subscribers to a Lock and Publish Account

Share content from a central administrator account to lock and publish accounts, which can edit selected content areas and send emails to their subscribers. Adding subscribers to a lock and publish account ensures that account users can send only to specific subscribers, and can only do so using approved content.

## Usage

Use this code example to construct your own calls to add subscribers at the lock and publish account level. You can use ClientID or ChannelMemberID to identify the account in which to add the subscriber.

```xml
<?xml version="1.0" encoding="utf-8"?>
<soapenv:Envelope
  xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
  xmlns:xsd="http://www.w3.org/2001/XMLSchema"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
>
  <soapenv:Header>
    <wsse:Security
      soapenv:mustUnderstand="1"
      xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd"
    >
      <wsse:UsernameToken
        wsu:Id="UsernameToken-32259181"
        xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd"
      >
        <wsse:Username>USERNAME</wsse:Username>
        <wsse:Password
          Type="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-username-token-profile-1.0#PasswordText"
          >PASSWORD</wsse:Password
        >
      </wsse:UsernameToken>
    </wsse:Security>
  </soapenv:Header>
  <soapenv:Body>
    <CreateRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <Options> </Options>
      <Objects xsi:type="Subscriber">
        <Client>
          <ID>123</ID>
        </Client>
        <ObjectID xsi:nil="true"> </ObjectID>
        <EmailAddress>help@example.com</EmailAddress>
        <Lists>
          <ID>123</ID>
          <ObjectID xsi:nil="true"> </ObjectID>
        </Lists>
      </Objects>
    </CreateRequest>
  </soapenv:Body>
</soapenv:Envelope>
```
