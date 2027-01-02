---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd3153f3eca6059339c2b11df342545f14a3d298a7b246e4e702609f40769686
title: Update a Data Extension with a Null Field Value
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/updating_a_data_extension_object_with_a_null_field_value.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/updating_a_data_extension_object_with_a_null_field_value.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bbed0d3f8dcbd1e2d00c4eeacd883ee35657a68415a96c1ad1e943c830bfb349
products:
  - Marketing Cloud Engagement
---
# Update a Data Extension with a Null Field Value

After assigning a value to a nullable field within a data extension, it may be necessary to return that field to a null value. When a call doesn't provide a value for a field in an update request, that field retains the current value. To overwrite the value of a field with a null value, the call must explicitly state that null value using the `NullAPIProperty` type.

Use these code examples to update a nullable field in a data extension to a null value.

## Sample .NET Code

```csharp
private void UpdateDEFieldToNull()
{
    SoapClient MCSOAPClient = new SoapClient();
    MCSOAPClient.ClientCredentials.UserName.UserName = "XXXXX";
    MCSOAPClient.ClientCredentials.UserName.Password = "XXXXX";
    string requestID;
    string status;
    DataExtensionObject DEO = new DataExtensionObject();
    DEO.CustomerKey = "ExampleDE";
    APIProperty EmailProperty = new APIProperty();
    EmailProperty.Name = "EMAIL";
    EmailProperty.Value = "example@example.com";
    APIProperty NumberProperty = new NullAPIProperty();
    NumberProperty.Name = "NumberField";
    DEO.Properties = new APIProperty[] { EmailProperty, NumberProperty };
    UpdateResult[] cresults = MCSOAPClient.Update(new UpdateOptions(), new APIObject[] { DEO }, out requestID, out status);
    foreach (UpdateResult result in cresults)
    {
        Console.WriteLine(result.StatusMessage);
    }
    Console.WriteLine(requestID + ": " + status);
}
```

## Sample SOAP Envelope

```xml
<soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/" xmlns:wsa="http://schemas.xmlsoap.org/ws/2004/08/addressing" xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd" xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
   <soap:Header>
      <wsse:Security soap:mustUnderstand="1">
         <wsse:UsernameToken>
            <wsse:Username>XXXXX</wsse:Username>
            <wsse:Password Type="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-username-token-profile-1.0#PasswordText">XXXXX</wsse:Password>
         </wsse:UsernameToken>
      </wsse:Security>
   </soap:Header>
   <soap:Body>
      <UpdateRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
         <Options/>
         <Objects xsi:type="DataExtensionObject">
            <CustomerKey>ExampleDE</CustomerKey>
            <Properties>
               <Property>
                  <Name>EMAIL</Name>
                  <Value>example@example.com</Value>
               </Property>
               <Property xsi:type="NullAPIProperty">
                  <Name>NumberField</Name>
               </Property>
            </Properties>
         </Objects>
      </UpdateRequest>
   </soap:Body>
</soap:Envelope>
```
