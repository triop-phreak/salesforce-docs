---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cfcea35212b71a6b723e6ceef2bd7086b1ad625141a0b8ae1ab0e9e117e9dfcf
title: Download the Salesforce Client Certificate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/ajax/guides/ajax/sforce-api-ajax-client-cert-for-om.md
canonical_url: https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-client-cert-for-om.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90c8d296f329123d3dd9ca624dd548214c688b4af2227f327b098c5cde1b236f
products:
  - Salesforce Platform
---

# Download the Salesforce Client Certificate

Your application (endpoint) server’s SSL/TLS can be configured to require client certificates (two-way SSL/TLS) to validate the identity of the Salesforce server when it takes the role of client to your server. If so, you can download the Salesforce client certificate from the Salesforce API page.

1.  From Setup, enter `API` in the `Quick Find` box, then select **API**.
2.  On the API WSDL page, click **Manage API Client Certificate**.
3.  On the Certificate and Key Management page, in the API Client Certificate section, click the  **API Client Certificate**.
4.  On the Certificates page, click **Download Certificate**. The .crt file is saved in the download location specified in your browser.

    Import the downloaded certificate into your application server, and configure your application server to request the client certificate. The application server then checks that the certificate used in the SSL/TLS handshake matches the one you downloaded.


**note:** Your application (endpoint) server must send intermediate certificates in the certificate chain, and the certificate chain must be in the correct order. The correct order is:

1.  Server certificate
2.  Intermediate certificate that signed the server certificate if the server certificate wasn’t signed directly by a root certificate
3.  Intermediate certificate that signed the certificate in step 2
4.  Any remaining intermediate certificates

    Don’t include the root certificate authority certificate. The root certificate isn’t sent by your server. Salesforce already has its own list of trusted certificates on file, and a certificate in the chain must be signed by one of those root certificate authority certificates.

