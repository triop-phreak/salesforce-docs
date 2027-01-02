---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb42e558936cc16c8d00a2a95b9c361dab754e13d1f2e0409b98738e53acd4a9
title: Retrieve Profile Attributes on the Subscriber Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/retrieving_profile_attributes_on_the_subscriber_object.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieving_profile_attributes_on_the_subscriber_object.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 541bad31744dea3f65e5eff9585cc8506e398fc25e7a58cc42da3743547bd5bc
products:
  - Marketing Cloud Engagement
---
# Retrieve Profile Attributes on the Subscriber Object

By retrieving information from the Subscriber object, you can get a list of values for each profile attribute defined in your account for each subscriber. Once retrieved, you can use this information in your own custom application or system. For example, you could build an application that dynamically retrieves available attributes from your account and uses that information in a triggered email send.

If you don't have more profile attributes defined in your account, this call retrieves the following information:

```
Attribute.Name = "Email Address"
Attribute.Value = "[subscriber email address]"
```

## Sample .NET Code

```
RetrieveRequest rr = new RetrieveRequest();
    rr.ObjectType = "Subscriber";
    rr.Properties = new String[] { "ID" };
    APIObject[] objs = null;
    status = partnerAPI.Retrieve(rr, out reqID, out objs);
    foreach (Subscriber s in objs)
    {
        foreach (etapi.Attribute att in s.Attributes)
        {
            Console.WriteLine("Name: " + att.Name + " Value: " + att.Value);
        }
    }
```

## Sample SOAP Envelope

```
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
    <soapenv:Header>
        <wsse:Security soapenv:mustUnderstand="1" xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd">
            <wsse:UsernameToken wsu:Id="UsernameToken-24440876" xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
            <wsse:Username>${#Project#username}</wsse:Username>
            <wsse:Password Type="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-username-token-profile-1.0#PasswordText">${#Project#pw}</wsse:Password>
            </wsse:UsernameToken>
        </wsse:Security>
    </soapenv:Header>
    <soapenv:Body>
        <RetrieveRequestMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
            <RetrieveRequest>
            <ClientIDs>
                <ClientID>1234567</ClientID>
            </ClientIDs>
            <ObjectType>Subscriber</ObjectType>
            <Properties>CreatedDate</Properties>
            <Properties>Client.ID</Properties>
            <Properties>EmailAddress</Properties>
            <Properties>SubscriberKey</Properties>
            <Properties>Status</Properties>
            <Properties>UnsubscribedDate</Properties>
            <Properties>EmailTypePreference</Properties>
            <Properties>ID</Properties>
            <!--This makes Profile Attributes show in the Results-->
            <Filter xsi:type="ns1:SimpleFilterPart" xmlns:ns1="http://exacttarget.com/wsdl/partnerAPI">
                <Property>SubscriberKey</Property>
                <SimpleOperator>equals</SimpleOperator>
                <Value>example@email.com</Value>
            </Filter>
            <QueryAllAccounts>false</QueryAllAccounts>
            </RetrieveRequest>
        </RetrieveRequestMsg>
    </soapenv:Body>
</soapenv:Envelope>

```
