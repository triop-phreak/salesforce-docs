---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0da7d6193f3c0a02fd57804e22b9f239d8c29a5845e4267cfc96396f532b44e5
title: Retrieve the Scheduled Send Time and Status of a Send
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/retrieving_the_scheduled_send_time_and_status_of_a_send.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieving_the_scheduled_send_time_and_status_of_a_send.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8b90fc6445dcade080004823bb8c9c83061708694d20601b3c5becaaf577f43
products:
  - Marketing Cloud Engagement
---
# Retrieve the Scheduled Send Time and Status of a Send

This page contains information about retrieving the scheduled send time and status of a scheduled send.

## Why Retrieve the Scheduled Send Time and Status of a Send

You can use the retrieved information to learn when a specific send job is sent to subscribers and take any necessary action, such as cancelling a send or scheduling a send to follow up on the original send.

## How to Retrieve the Scheduled Send Time and Status of a Send

Use the sample code below as a model for your own API call.

### Sample SOAP Envelope

```
<soapenv:Body>
      <RetrieveRequestMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
         <RetrieveRequest>
            <Options>
            </Options>
            <ObjectType>Send</ObjectType>
            <Properties>ID</Properties>
            <Properties>Client.ID</Properties>
            <Properties>Email.ID</Properties>
            <Properties>SendDate</Properties>
            <Properties>FromName</Properties>
            <Properties>Duplicates</Properties>
            <Properties>InvalidAddresses</Properties>
            <Properties>ExistingUndeliverables</Properties>
            <Properties>ExistingUnsubscribes</Properties>
            <Properties>HardBounces</Properties>
            <Properties>SoftBounces</Properties>
            <Properties>OtherBounces</Properties>
            <Properties>UniqueClicks</Properties>
            <Properties>UniqueOpens</Properties>
            <Properties>NumberSent</Properties>
            <Properties>Unsubscribes</Properties>
            <Properties>MissingAddresses</Properties>
            <Properties>Subject</Properties>
            <Properties>PreviewURL</Properties>
            <Properties>SentDate</Properties>
            <Properties>EmailName</Properties>
            <Properties>Status</Properties>
            <Filter xsi:type="SimpleFilterPart">
               <Property>ID</Property>
               <SimpleOperator>equals</SimpleOperator>
               <Value>123456789</Value>
            </Filter>
         </RetrieveRequest>
      </RetrieveRequestMsg>
   </soapenv:Body>
```
