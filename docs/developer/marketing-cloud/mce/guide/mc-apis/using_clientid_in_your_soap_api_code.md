---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: afbc32d9bc0668bbe169a0b3b7cc6a7cc0166a8c820f043999844b38b489a841
title: Use ClientID in Your Code
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/using_clientid_in_your_soap_api_code.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/using_clientid_in_your_soap_api_code.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e2d5487333dafb446e9a146806e152f9db89583544faa069e701b295793f173
products:
  - Marketing Cloud Engagement
---
# Use ClientID in Your Code

Use ClientID to control which account an object is associated with when using Marketing Cloud Engagement Enterprise, Enterprise 2.0, and Agency editions. To ensure the object is created in the right account, specify the client ID on all objects passed into the API.

When you provision an account through the API, you can set a PartnerKey for the account to identify it externally. Reference the PartnerKey in the ClientID object PartnerClientKey property. If you don't associate PartnerKey with the account, use the ClientID objectID property with your account ID as the value.

Marketing Cloud Engagement maintains the PartnerClientKey property for legacy functionality and backwards compatibility. To avoid performance issues, don't use this property in new code or integrations. Replace this property with ClientID whenever possible.

## Sample .NET Code

These .NET code examples show how to use the ClientID in your code.

### Authenticate to the SOAP API Using the Parent Account

```
// Initialize the web service proxy
PartnerAPIWse integrationFramework = new PartnerAPIWse();
// Set the username/password.  This is using the Username token of WS-Security 1.0
UsernameTokenProvider utp = new UsernameTokenProvider("username", "password");
integrationFramework.SetClientCredential<UsernameToken>(utp.GetToken());
// Declare the policy
policy = new Policy(new UsernameOverTransportAssertion());
integrationFramework.SetPolicy(policy);
...
```

### Create an Account with a Partner Key

```
Account account = new Account();
account.Name = "Account " + name;
account.PartnerKey = "12345"; // partner key eases the management of sub-accounts
account.FromName = "Account " + name;
```

### Create a ClientID

```
ClientID clientId = new ClientID();
// Option #1 - Use Account ID
//clientId.ID = 12345;
//clientId.IDSpecified = true;
// Option #2 - Use the partner key you provided for the account
clientId.PartnerClientKey = "12345";
...
```

### Create a List

```
List list = new List();
list.Client = clientID; // The owner of the list
list.PartnerKey = "121245"; // Your identifier for the list
list.ListName = "Campaign 1";
list.Description = "Subscriber in Campaign 1";
```

### Retrieve a List from a Specific Account

```xml
ClientID rrclient = new ClientID();
rrclient.ID = 12345;
rrclient.IDSpecified = true;
rr.Options.Client = rrclient;
... // Retrive the list
```

or

```xml
ClientID[] clients = new ClientID[1];
clients[0] = new ClientID();
clients[0].ID = 12345;
clients[0].IDSpecified = true;
rr.ClientIDs = clients;
... // Retrive the list
```

## SOAP Envelopes

Use ClientID in your SOAP calls differently, depending on the method. In each of these examples, notice the unique placement and usage of the Client property in the SOAP body.

### ClientID for Create

```xml
<CreateRequest xmlns="http://exacttarget.com/wsdl/partnerAPI" xmlns:ns2="urn:fault.partner.exacttarget.com">
   <Options>
      <RequestType>Asynchronous</RequestType>
   </Options>
   <Objects xsi:type="DataFolder" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
      <Client>
         <ID>1234567</ID>
      </Client>
      <ModifiedDate xsi:nil="true"/>
      <ObjectID xsi:nil="true"/>
      <CustomerKey>LandingPageExample V2</CustomerKey>
      <ParentFolder>
         <ModifiedDate xsi:nil="true"/>
         <ID>1651427</ID>
         <ObjectID xsi:nil="true"/>
      </ParentFolder>
      <Name>testtest</Name>
      <Description>Words</Description>
      <ContentType>content</ContentType>
      <IsActive>true</IsActive>
      <IsEditable>true</IsEditable>
      <AllowChildren>true</AllowChildren>
   </Objects>
</CreateRequest>
```

### ClientID for Delete

```xml
<DeleteRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
   <Objects xsi:type="DataExtensionObject">
      <Client>
         <ID>1234567</ID>
      </Client>
      <CustomerKey>DE_SNKRS_REL_12345-YYY_1WEEK</CustomerKey>
      <Keys>
         <Key>
            <Name>SubscriberKey</Name>
            <Value>TRANS_example1@bh.exacttarget.com</Value>
         </Key>
      </Keys>
   </Objects>
</DeleteRequest>
```

### ClientID for Perform

```xml
<PerformRequestMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
   <Action>start</Action>
   <Definitions>
      <Definition xsi:type="Automation">
         <Client>
            <ID>1234567</ID>
         </Client>
         <ObjectID>d3f5e492-f1a9-47be-a510-15b0d8de65d3</ObjectID>
      </Definition>
   </Definitions>
</PerformRequestMsg>
```

### ClientID for Retrieve

```xml
<RetrieveRequestMsg xmlns="http://exacttarget.com/wsdl/partnerAPI">
   <RetrieveRequest>
      <ClientIDs>
         <ClientID>1234567</ClientID>
      </ClientIDs>
      <ObjectType>DataFolder</ObjectType>
      <Properties>Client.ID</Properties>
      <Properties>CreatedDate</Properties>
      <Properties>CustomerKey</Properties>
      <Properties>Description</Properties>
      <Properties>ID</Properties>
      <Properties>IsActive</Properties>
      <Properties>Name</Properties>
      <Properties>ObjectID</Properties>
      <Filter xsi:type="SimpleFilterPart">
         <Property>ID</Property>
         <SimpleOperator>equals</SimpleOperator>
         <Value>69236</Value>
      </Filter>
      <QueryAllAccounts>false</QueryAllAccounts>
   </RetrieveRequest>
</RetrieveRequestMsg>
```

### ClientID for Update

```xml
<UpdateRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
   <Options/>
   <Objects xsi:type="DataExtension">
      <Client>
         <ID>1234567</ID>
      </Client>
      <partnerkey xsi:nil="true"/>
      <modifieddate xsi:nil="true"/>
      <objectid xsi:nil="true"/>
      <CustomerKey>TSD_BASE_TEMPLATE</CustomerKey>
      <Fields>
         <Field>
            <partnerkey xsi:nil="true"/>
            <modifieddate xsi:nil="true"/>
            <Name>cp_code</Name>
            <ObjectID>e83ef05e-5487-4252-bb0c-48c0a632db0b</ObjectID>
            <MaxLength>190</MaxLength>
         </Field>
      </Fields>
   </Objects>
</UpdateRequest>
```
