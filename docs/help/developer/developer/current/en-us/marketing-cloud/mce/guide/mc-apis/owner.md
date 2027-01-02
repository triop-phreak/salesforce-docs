---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f936ab77ba23c11dd8fd4202ac4f4b0ef54bdcec8acf75db16ad08fe3437cae1
title: Owner
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/owner.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/owner.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e976f590f6e69659c4231f13e5b3311d95182a9fe1eec0d6a8e2436f17e9ea24
products:
  - Marketing Cloud Engagement
---
# Owner

Specifies the owner of a subscriber for triggered sends. Use the Client property to specify the On-Your-Behalf AccountID as the owner of the triggered send. Otherwise, use the FromAddress and FromName to specify the owner.

## Properties

| Name          | Data Type                            | Description                                                                                                            |
| ------------- | ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| `Client`      | [ClientID](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/clientid.md) object       | Specifies the account ownership and context of an object.                                                              |
| `FromAddress` | String                               | Indicates From address associated with a object. Deprecated for email send definitions and triggered send definitions. |
| `FromName`    | String                               | Specifies the default email message From Name. Deprecated for email send definitions and triggered send definitions.   |
| `User`        | [AccountUser](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/accountuser.md) object | Specifies the account user listed as owner.                                                                            |

## Sample SOAP Envelope

```xml
<soapenv:Body>
  <CreateRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
    <Options/>
    <Objects xsi:type="ns1:TriggeredSend" xmlns:ns1="http://exacttarget.com/wsdl/partnerAPI">
      <TriggeredSendDefinition>
        <CustomerKey>TE_Test_Key</CustomerKey>
      </TriggeredSendDefinition>
      <Subscribers>
        <Attributes>
          <Name>Message</Name>
          <Value>Subject GBK</Value>
        </Attributes>
        <Owner>
          <FromName>From_Name</FromName>
          <FromAddress>johndoe@example.com</FromAddress>
          <Client>
            <ID>10008968</ID>
          </Client>
        </Owner>
        <SubscriberKey>Subscriber</SubscriberKey>
        <EmailAddress>example@example.com</EmailAddress>
      </Subscribers>
    </Objects>
  </CreateRequest>
</soapenv:Body>
```
