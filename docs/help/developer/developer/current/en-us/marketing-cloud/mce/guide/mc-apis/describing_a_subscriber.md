---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 247b509bbbea59347c39867cce7b5129155c3e8958393b751bda819f39ed2435
title: Describe a Subscriber
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/describing_a_subscriber.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/describing_a_subscriber.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd20d2d5e668b4dc71d90702dcf26bb7827c295141d2f9da517c966a93f5e116
products:
  - Marketing Cloud Engagement
---
# Describe a Subscriber

## Why Describe a Subscriber

The Subscriber object is the only object that returns both Properties and ExtendedProperties. Properties include the base Subscriber properties, and ExtendedProperties include subscriber attribute metadata. This call is ideally suited for building a profile center.

## How To Describe a Subscriber

Use the information below to create your own API to describe a subscriber.

### Sample .NET Code

```
// Instantiate a Request Object for Subscriber
ObjectDefinitionRequest request = new ObjectDefinitionRequest();
request.ObjectType = "Subscriber";
// Execute the Request
ObjectDefinition[] results = integrationFramework.Describe(new ObjectDefinitionRequest[] { request }, out requestID);
// Output the Results
Console.WriteLine("_________Properties______________");
Console.WriteLine(results[0].Name);
for (int i = 0; i < results[0].Properties.Length; i++)
{
       Console.WriteLine("Name:\t" + results[0].Properties[i].Name);
       Console.WriteLine("PropertyType:\t" + results[0].Properties[i].PropertyType);
       Console.WriteLine("isRetrievable:\t" + results[0].Properties[i].IsRetrievable);
}
Console.WriteLine("_________ExtendedProperties______________");
if (results[0].ExtendedProperties != null)
{
       for (int i = 0; i < results[0].ExtendedProperties.Length; i++)
       {
              Console.WriteLine("Name:\t" + results[0].ExtendedProperties[i].Name);
              Console.WriteLine("PropertyType:\t" + results[0].ExtendedProperties[i].PropertyType);
              Console.WriteLine("isRequired:\t" + results[0].ExtendedProperties[i].IsRequired);
              Console.WriteLine("isViewable:\t" + results[0].ExtendedProperties[i].IsViewable);
              Console.WriteLine("isRetrievable:\t" + results[0].Properties[i].IsRetrievable);
       }
}
```

### Output

```
_________Properties______________
Name:           ID
PropertyType:   string
isRetrievable:  True
Name:           CreatedDate
PropertyType:   string
isRetrievable:  True
Name:           Client.ID
PropertyType:   string
isRetrievable:  True
Name:           EmailAddress
PropertyType:   string
isRetrievable:  True
Name:           SubscriberKey
PropertyType:   string
isRetrievable:  True
Name:           UnsubscribedDate
PropertyType:   string
isRetrievable:  True
Name:           Status
PropertyType:   string
isRetrievable:  True
Name:           EmailTypePreference
PropertyType:   string
isRetrievable:  True
Name:           Attributes
PropertyType:   string
isRetrievable:  False
Name:           PartnerType
PropertyType:   string
isRetrievable:  False
Name:           Lists
PropertyType:   string
isRetrievable:  False
Name:           GlobalUnsubscribeCategory
PropertyType:   string
isRetrievable:  False
Name:           SubscriberTypeDefinition
PropertyType:   string
isRetrievable:  False
Name:           Client
PropertyType:   string
isRetrievable:  False
Name:           PartnerProperties
PropertyType:   string
isRetrievable:  False
Name:           ModifiedDate
PropertyType:   string
isRetrievable:  False
Name:           ObjectID
PropertyType:   string
isRetrievable:  False
Name:           CustomerKey
PropertyType:   string
isRetrievable:  False
Name:           Owner
PropertyType:   string
isRetrievable:  False
_________ExtendedProperties______________
Name:           CarId
PropertyType:   double
isRequired:     False
isViewable:     True
isRetrievable:  True
Name:           Birthday
PropertyType:   datetime
isRequired:     False
isViewable:     True
isRetrievable:  True
Name:           CollegeName
PropertyType:   string
isRequired:     False
isViewable:     True
isRetrievable:  True
Name:           Hair Color
PropertyType:   string
isRequired:     False
isViewable:     True
isRetrievable:  True
Name:           ZIP Code
PropertyType:   string
isRequired:     False
isViewable:     True
```

### Sample SOAP Envelope

```
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
   <soapenv:Header>
      <wsse:Security soapenv:mustUnderstand="1" xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd">
         <wsse:UsernameToken wsu:Id="UsernameToken-31606811" xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
            <wsse:Username>XXXXX</wsse:Username>
            <wsse:Password Type="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-username-token-profile-1.0#PasswordText">XXXXX</wsse:Password>
         </wsse:UsernameToken>
      </wsse:Security>
   </soapenv:Header>
   <soapenv:Body>
      <DefinitionRequestMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
         <DescribeRequests>
            <ClientIDs>
               <ID>12345</ID>
            </ClientIDs>
            <ObjectDefinitionRequest>
               <ObjectType>Subscriber</ObjectType>
            </ObjectDefinitionRequest>
         </DescribeRequests>
      </DefinitionRequestMsg>
   </soapenv:Body>
</soapenv:Envelope>
```

## See Also

- [Subscriber Object](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/subscriber.md)
- _Salesforce Help_: [Profile Center](https://help.salesforce.com/articleView?id=mktg.mc_es_profile_center.htm)
