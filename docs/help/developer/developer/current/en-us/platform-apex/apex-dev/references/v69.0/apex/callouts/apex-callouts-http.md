---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1fe3465188f74191a409c63dde4edc7415d5b61d3c6c15907de2d456345d5ece
title: Invoking HTTP Callouts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/callouts/apex-callouts-http.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-http.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0dd654b047490072da2d304747130d40bba8b7d27e31a5903ec03867f5a261b8
products:
  - Salesforce Platform
---

# Invoking HTTP Callouts

Apex provides several built-in classes to work with HTTP services and create HTTP requests like GET, POST, PUT, and DELETE.

You can use these HTTP classes to integrate to REST-based services. They also allow you to integrate to SOAP-based web services as an alternate option to generating Apex code from a WSDL. By using the HTTP classes, instead of starting with a WSDL, you take on more responsibility for handling the construction of the SOAP message for the request and response.

- [HTTP Classes](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-restful-http.md)

- [Testing HTTP Callouts](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-restful-http-testing.md)


    To deploy or package Apex, 75% of your code must have test coverage. By default, test methods don’t support HTTP callouts, so tests that perform callouts fail. Enable HTTP callout testing by instructing Apex to generate mock responses in tests, using `Test.setMock`.
