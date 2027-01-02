---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2e96c6086e03db3896880fc66b9d32da760b42a9db1759154868d19298c52d7
title: Using Certificates
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/callouts/apex-callouts-client-certs.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-client-certs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9135e6787f28110efb85075ce534aa271c94af391733fd3aed6d017ab3279934
products:
  - Salesforce Platform
---

# Using Certificates

To use two-way SSL authentication, send a certificate with your callout that was either generated in Salesforce or signed by a certificate authority (CA). Sending a certificate enhances security because the target of the callout receives the certificate and can use it to authenticate the request against its keystore.

To enable two-way SSL authentication for a callout:

1.  [Generate a certificate](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-client-certs-generate.md).
2.  Integrate the certificate with your code. See [Using Certificates with SOAP Services](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-client-certs-soap.md) and [Using Certificates with HTTP Requests](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-client-certs-http.md).
3.  If you’re connecting to a third party and using a self-signed certificate, share the Salesforce certificate with them so that they can add the certificate to their keystore. If you’re connecting to another application, generate and integrate the certificate with your code, and then ensure that the Web or application server is configured to accept the certificate. This process depends on the type of Web or application server you use.
4.  Configure the [remote site settings](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-remote-site-settings.md) for the callout. Before any Apex callout can call an external site, that site must be registered in the Remote Site Settings page, or the callout fails.

    If the callout specifies a named credential as the endpoint, you don’t need to configure remote site settings. To set up named credentials, see [Named Credentials and External Credentials](https://help.salesforce.com/s/articleView?id=sf.nc_named_creds_and_ext_creds.htm) in Salesforce Help.

- [Generating Certificates](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-client-certs-generate.md)

- [Using Certificates with SOAP Services](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-client-certs-soap.md)


    To support two-way authentication for a callout to a SOAP web service, generate a certificate in Salesforce or import a key pair from a keystore into Salesforce. Then integrate the certificate with your Apex.

- [Using Certificates with HTTP Requests](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-callouts-client-certs-http.md)
