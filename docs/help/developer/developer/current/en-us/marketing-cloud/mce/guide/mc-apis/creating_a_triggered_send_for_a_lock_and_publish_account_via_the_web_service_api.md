---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62081cec1354114d520c05eb734c57cbee44d8bd03a6c52e98554d8ee4fc86be
title: Create a Triggered Send for a Lock and Publish Account
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/creating_a_triggered_send_for_a_lock_and_publish_account_via_the_web_service_api.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/creating_a_triggered_send_for_a_lock_and_publish_account_via_the_web_service_api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10dda0634c9f85254fb26c4dc13dd50633d280641de0bfe048e31cba4551fe7a
products:
  - Marketing Cloud Engagement
---
# Create a Triggered Send for a Lock and Publish Account

This page contains conceptual and procedural information about creating a triggered send for a Lock and Publish account via the SOAP API.

## Why Create a Triggered Send for a Lock and Publish Account

By creating a triggered send tied to a Lock and Publish account, you can take advantage of the personalization capabilities of the account while utilizing the immediacy and availability of a triggered send.

## How To Create a Triggered Send for a Lock and Publish Account

Use the sample code below as a model to create your own triggered send for a Lock and Publish account. Use the Channel Member ID as the value of OwnerID to create the send for a lock and publish account from the top level admin account.

### Sample SOAP Envelope

```
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:wsa="http://schemas.xmlsoap.org/ws/2004/08/addressing" xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd" xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
   <soap:Header>
      <wsa:Action>Create</wsa:Action>
      <wsa:MessageID>urn:uuid:bd9bc23b-42da-4c2e-b4c1-b1e822f520a6</wsa:MessageID>
      <wsa:ReplyTo>
         <wsa:Address>http://schemas.xmlsoap.org/ws/2004/08/addressing/role/anonymous</wsa:Address>
      </wsa:ReplyTo>
      <wsa:To>https://YOUR_SUBDOMAIN.soap.marketingcloudapis.com/Service.asmx</wsa:To>
      <wsse:Security soap:mustUnderstand="1">
         <wsse:UsernameToken wsu:Id="SecurityToken-884da619-59bb-4db6-834d-138322342442">
            <wsse:Username>USER</wsse:Username>
            <wsse:Password Type="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-username-token-profile-1.0#PasswordText">PASSWORD</wsse:Password>
         </wsse:UsernameToken>
      </wsse:Security>
   </soap:Header>
   <soap:Body>
      <CreateRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
         <Options/>
         <Objects xsi:type="TriggeredSend">
            <ObjectID xsi:nil="true"/>
            <TriggeredSendDefinition>
               <ObjectID xsi:nil="true"/>
               <CustomerKey>Test_Triggered</CustomerKey>
            </TriggeredSendDefinition>
            <Subscribers>
               <ObjectID xsi:nil="true"/>
               <Owner>
                  <Client>
                     <ID>INSERT ID NUMBER HERE</ID>
                  </Client>
               </Owner>
               <EmailAddress>help@example.com</EmailAddress>
               <SubscriberKey>help@example.com</SubscriberKey>
            </Subscribers>
         </Objects>
      </CreateRequest>
   </soap:Body>
</soap:Envelope>
```
