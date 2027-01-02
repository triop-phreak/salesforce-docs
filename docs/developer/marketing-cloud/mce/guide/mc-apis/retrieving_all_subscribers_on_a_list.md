---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4b104f6d992a6708d362fadf4caf23caa6db38e17acc4ebb92f558f013d0cf8
title: Retrieve All Subscribers on a List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/retrieving_all_subscribers_on_a_list.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieving_all_subscribers_on_a_list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3848331b3ce4debd05569ce5ab19e3a8c6225ef0fd1507605cda6ec8be1aeb46
products:
  - Marketing Cloud Engagement
---
# Retrieve All Subscribers on a List

This page contains information about retrieving all subscribers on a list.

## Why Retrieve All Subscribers on a List

You can use this call to get information about the subscribers on a list, including their subscription status.

## How To Retrieve All Subscribers on a List

Use the sample code below as an example to build your own API calls.

### Sample .NET Code

```
// Filter by ListID
SimpleFilterPart sfp = new SimpleFilterPart();
sfp.Property = "ListID";
sfp.SimpleOperator = SimpleOperators.equals;
sfp.Value = new string[] {"503" };
// Create the RetrieveRequest ListSubscriber objects
RetrieveRequest rr = new RetrieveRequest();
rr.ObjectType = "ListSubscriber";
rr.Properties = new string[] { "ListID", "SubscriberKey", "Status" };
rr.Filter = sfp;
string status = integrationFramework.Retrieve(rr, out requestID, out results);
// Iterate over the results
Console.WriteLine("List Subscriber Details:\tList ID\tSubscriberKey\tStatus");
for (int i = 0; i < results.Length; i++)
{
       ListSubscriber ls = (ListSubscriber)results[i];
       Console.WriteLine("List Subscriber Details:\t{0}\t{1}\t{2}", ls.ListID, ls.SubscriberKey, ls.Status);
}
```

### Output

```
List Subscriber Details:      List ID   SubscriberKey         Status
List Subscriber Details:      503       test1@example.com     Active
List Subscriber Details:      503       test2@example.com     Active
List Subscriber Details:      503       hello@example.com     Active
List Subscriber Details:      503       hello22@example.com   Unsubscribed
```

### Sample SOAP Envelope

```
<Envelope xmlns="http://schemas.xmlsoap.org/soap/envelope/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
   <Header>
      <fueloauth>YOUR_ACCESS_TOKEN</fueloauth>
   </Header>
   <Body>
      <RetrieveRequestMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
         <RetrieveRequest>
            <ObjectType>ListSubscriber</ObjectType>
            <Properties>ObjectID</Properties>
            <Properties>SubscriberKey</Properties>
            <Properties>CreatedDate</Properties>
            <Properties>ModifiedDate</Properties>
            <Properties>Client.ID</Properties>
            <Properties>Client.PartnerClientKey</Properties>
            <Properties>ListID</Properties>
            <Properties>Status</Properties>
            <Filter xmlns:ns1="http://exacttarget.com/wsdl/partnerAPI" xsi:type="ns1:SimpleFilterPart">
               <Property>ListID</Property>
               <SimpleOperator>equals</SimpleOperator>
               <Value>503</Value>
            </Filter>
         </RetrieveRequest>
      </RetrieveRequestMsg>
   </Body>
</Envelope>
```
