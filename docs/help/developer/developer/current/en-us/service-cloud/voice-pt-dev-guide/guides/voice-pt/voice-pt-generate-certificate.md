---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ea081be1e5847948abb819c5399c747d4db93d89b9f22268527df5937f672f7
title: Generate a Self-Signed Certificate with OpenSSL
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-generate-certificate.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-generate-certificate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5acac3c53fa16f52510e8b8e564b0162194d94f327867cb33e16571afa4f0046
products:
  - Service Cloud Voice
---

# Generate a Self-Signed Certificate with OpenSSL

Use OpenSSL to generate an RSA private key and certificate.

You need the certificate to set up the contact center. The **reqTelephonyIntegrationCertificate** value is the value in server.crt from these steps.

**important:** **This key pair must be unique for each org installation.** Shared key pairs allow the private key holder to call Salesforce Voice APIs for any org using the corresponding public key. Subscriber orgs are able to rotate this key on demand.

1.  Create a folder to hold the generated certificate: `$ mkdir certificates`

2.  Change the current directory to the certificates folder: `$ cd certificates`

3.  In the certificates folder, specify a password and generate an RSA private key. Replace `<your_password>` with your own password.

    **note:** The Certificate Authorities use this password to authenticate the certificate owner when they want to revoke their certificate. Because the certificate is self-signed, you can’t revoke it using CRL (Certificate Revocation List).

    `$ openssl genrsa -des3 -passout pass:<your_password> -out server.pass.key 2048`

4.  Create a key file from the server.pass.key file, using the password that you just created. `$ openssl rsa -passin pass:<your_password> -in server.pass.key -out server.key`

5.  Delete the server.pass.key: `$ rm server.pass.key`

6.  Request and generate the certificate: `$ openssl req -new -key server.key -out server.csr`

7.  Enter the requested information. Press **Enter** when prompted for the challenge password. To skip entering a company name, enter a period`(.)`.

8.  Generate the SSL certificate: `$ openssl x509 -req -sha256 -days 365 -in server.csr -signkey server.key -out server.crt`
