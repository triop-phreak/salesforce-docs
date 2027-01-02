---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf88e5b518887476ee2a71d7732ab41476a5efcf03f4bb9a25fba8636fe17693
title: Update Column Properties for a Data Extension
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/updating_column_properties_for_an_existing_data_extension.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/updating_column_properties_for_an_existing_data_extension.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ffd9b577d71678785c07d82fc9ea500b7631e3ef1d35d5595720af9a954a0e2
products:
  - Marketing Cloud Engagement
---
# Update Column Properties for a Data Extension

You can use SOAP API to update column properties in an existing data extension to change how the data extension handles information. For example, you can change the number of characters allowed in a field.

**note:** We recommend that you use REST API operations to update data extensions instead of using SOAP API. See [UpdateDataExtension](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc-custom_objects?meta=updateDataExtension).

## Sample SOAP Envelope

To modify a field in a data extension, you must specify the ObjectID for the DataExtensionField object. If you don't specify an ObjectID, SOAP API adds a new column with the same name as the existing column, which produces an error. Use the `Retrieve` method on the DataExtensionField object to find the ObjectID.

```xml
<soap:envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:header>
    <wsse:security soap:mustunderstand="1" xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd">
      <wsse:usernametoken wsu:id="UsernameToken-1" xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd">
        <wsse:username>ccc</wsse:username>
        <wsse:password type="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-username-token-profile-1.0#PasswordText">ccc</wsse:password>
      </wsse:usernametoken>
    </wsse:security>
  </soap:header>
  <soap:body>
    <updaterequest xmlns="http://exacttarget.com/wsdl/partnerAPI" xmlns:ns2="urn:fault.partner.exacttarget.com">
      <objects xsi:type="DataExtension" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
        <PartnerKey xsi:nil="true"></PartnerKey>
        <ModifiedDate xsi:nil="true"></ModifiedDate>
        <ObjectID xsi:nil="true"></ObjectID>
        <CustomerKey>ExampleDataExtension</CustomerKey>
        <fields>
          <field>
            <PartnerKey xsi:nil="true"></PartnerKey>
            <ModifiedDate xsi:nil="true"></ModifiedDate>
            <ObjectID>239a63a4-e5a3-4bca-9f72-f731f793a47a</ObjectID>
            <Name>FieldOne</Name>
            <DefaultValue></DefaultValue>
            <MaxLength>80</MaxLength>
          </field>
        </fields>
      </objects>
    </updaterequest>
  </soap:body>
</soap:envelope>
```
