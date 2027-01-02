---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 401c1c60ba44de3182762ce4521f116d21f81708a30045616577a1203711e5c8
title: Using Certificates with SOAP Services
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/callouts/apex-callouts-client-certs-soap.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-client-certs-soap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0acdabf320d4398264358f5714c86a3329544b429b7d0cabdf3f822a877d4140
products:
  - Salesforce Platform
---

# Using Certificates with SOAP Services

To support two-way authentication for a callout to a SOAP web service, generate a certificate in Salesforce or import a key pair from a keystore into Salesforce. Then integrate the certificate with your Apex.

**important:** We recommend storing mutual authentication certificates for external web services in a Java keystore. For more information, see [Certificates and Keys](https://help.salesforce.com/articleView?id=security_keys_about.htm).

To integrate the certificate with your Apex:

1.  Receive the WSDL for the web service from the third party, or generate it from the application you want to connect to.
2.  Generate Apex classes from the WSDL for the web service. See [SOAP Services: Defining a Class from a WSDL Document](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-wsdl2apex.md).
3.  The generated Apex classes include a stub for calling the third-party web service represented by the WSDL document. Edit the Apex classes, and assign a value to a `clientCertName_x` variable on an instance of the stub class. The value must match the `Unique Name` of the certificate that you generated on the Certificate and Key Management page.

This example illustrates editing the Apex classes and works with the sample WSDL file in [Generated WSDL2Apex Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-wsdl2apex-gen-code.md). The example assumes that you generated a certificate with the `Unique Name` of `DocSampleCert`.



```apex
docSample.DocSamplePort stub = new docSample.DocSamplePort();
stub.clientCertName_x = 'DocSampleCert';
String input = 'This is the input string';
String output = stub.EchoString(input);

```
