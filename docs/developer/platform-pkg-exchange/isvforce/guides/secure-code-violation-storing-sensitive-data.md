---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5cf2dfdd38c823acefebf7cfcc59d9c833b9cf0edede701776acbca6c3c409bf
title: Store Sensitive Data Insecurely
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/secure-code-violation-storing-sensitive-data.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-violation-storing-sensitive-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d69e6ad648f6d40a65a45c256387fa3f7abc311f2b5f43d435bccfd1bbc4296
products:
  - AppExchange
---

# Store Sensitive Data Insecurely

Follow enterprise security standards when you export data from the Salesforce Platform and when you store secret data in the platform.

Insecure sensitive data storage provides many avenues for hackers to pose threats. For example, an org administrator is the only person who is supposed to know the API key. Hackers can use an exposed key to communicate data over admin channels to remote endpoints.

Salesforce takes threats to data that originate in your solution seriously. A data breach or loss caused by a vulnerability in your solution jeopardizes your relationship with Salesforce.

Follow the enterprise standards in [Storing Sensitive Data](https://developer.salesforce.com/developer-centers/security) when:

-   Exporting customer data from the Salesforce platform.
-   Storing secrets such as cryptographic keys, session ids, or passwords in the Salesforce Platform.

## Metadata Example

The metadata in this example represents a custom object. This custom object definition isn’t secure because the `<visibility>` tag for the API key field is set to `Public`. The field can be viewed in plain text.

```xml
<CustomObject xmlns="http://soap.sforce.com/2006/04/metadata">
   <fields>
        <fullName>apiKey__c</fullName>
        <externalId>false</externalId>
        <fieldManageability>DeveloperControlled</fieldManageability>
        <label>apiKey</label>
        <length>50</length>
        <required>false</required>
        <type>Text</type>
        <unique>false</unique>
   </fields>
   <label>Phone Verify Setting</label>
   <pluralLabel>Phone Verify Settings</pluralLabel>
   <visibility>Public</visibility>
</CustomObject>
```

When storing a secret in a custom object, such as an API key, encrypt it. Store the encryption key separately in a protected custom setting or a protected custom metadata API field.

