---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 322d54081ae7d1994757b23ad4fd1f604d2bf9c49cadbdb3dbdf6a0aca62d14c
title: Using Certificates with HTTP Requests
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/callouts/apex-callouts-client-certs-http.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-client-certs-http.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c77a193e6b9afa32eaf64f9596ee413d811daf45ada2e5f8c4c89f65496dfa56
products:
  - Salesforce Platform
---

# Using Certificates with HTTP Requests

After you have generated a certificate in Salesforce, you can use it to support two-way authentication for a callout to an HTTP request.

To integrate the certificate with your Apex:

1.  [Generate a certificate](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-client-certs-generate.md). Note the `Unique Name` of the certificate.
2.  In your Apex, use the `setClientCertificateName` method of the `HttpRequest` class. The value used for the argument for this method must match the `Unique Name` of the certificate that you generated in the previous step.

The following example illustrates the last step of the previous procedure. This example assumes that you previously generated a certificate with a `Unique Name` of `DocSampleCert`.



```apex
HttpRequest req = new HttpRequest();
req.setClientCertificateName('DocSampleCert');
```
