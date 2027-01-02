---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba10ce216a88e725b1ead8dfa47eab9b6635f3a0d5cdc4bc9b1634d3babbb740
title: Webservice Methods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/webservices/apex-web-services-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-web-services-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a275a57d5509145444954c965b1aea900f5b74ba4427167f41ffd61c9575ae0e
products:
  - Salesforce Platform
---

# Webservice Methods

Apex class methods can be exposed as custom SOAP Web service calls. This allows an external application to invoke an Apex Web service to perform an action in Salesforce. Use the `webservice` keyword to define these methods. For example:



```apex
global with sharing class MyWebService {
    webservice static Id makeContact(String contactLastName, Account a) {
        Contact c = new Contact(lastName = contactLastName, AccountId = a.Id);
        insert as user c;
        return c.id;
    }
}
```

A developer of an external application can integrate with an Apex class containing `webservice` methods by generating a WSDL for the class. To generate a WSDL from an Apex class detail page:

1.  In the application from Setup, enter “Apex Classes” in the `Quick Find` box, then select **Apex Classes**.
2.  Click the name of a class that contains `webservice` methods.
3.  Click **Generate WSDL**.
