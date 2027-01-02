---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af452073380fa3929526b6df85036181b8278c8d404338d03254a010736127e7
title: Overloading Web Service Methods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/webservices/apex-web-services-methods-overloading.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-web-services-methods-overloading.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: acfc832dedb42ed23ddf4691c0d435e7737c6b6b914c7747b42de47d8195ea82
products:
  - Salesforce Platform
---

# Overloading Web Service Methods

SOAP and WSDL do not provide good support for overloading methods. Consequently, Apex does not allow two methods marked with the `webservice` keyword to have the same name. Web service methods that have the same name in the same class generate a compile-time error.
