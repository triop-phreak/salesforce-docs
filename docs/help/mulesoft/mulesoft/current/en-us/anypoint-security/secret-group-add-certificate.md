---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 44879b4f921697141c4070c6c35f9c5ed32e93bd7def64366d3a635873661f19
title: Add a Certificate
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/anypoint-security/secret-group-add-certificate.md
canonical_url: https://docs.mulesoft.com/anypoint-security/secret-group-add-certificate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bdcb91304b6a031aecefcfeaf85ba4075fda57f0fe6a6a45054166a7ef2a286e
description: MuleSoft Documentation Site
products:
  - Security
latest: true
---
---
product: Security
version: master
---

# Add a Certificate

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Add a Privacy-Enhanced Mail (PEM) certificate to your secret group to use a Base64-encoded DER
certificate. This certificate is the "leaf" (end-entity) certificate.

1.  In the Secret Groups list view, select the secret group you need to add a certificate to and
    click **Edit**.

2.  In the menu on the left, select **Certificate** and then click **Add Certificate**.

3.  In the **Add Certificate** screen, complete these fields:

    - **Name**  
      Enter a name for your certificate.

    - **Type**  
      Select **PEM** from the drop-down menu.

    - **Certificate File**  
      Click **Choose File** and select the certificate file to upload.

    - **Override Expiration Date**  
      If you want to override the current expiration date of the certificate, select a new
      expiration date.

4.  Click **Save**.

## See Also

- [Create a Secret Group](https://docs.mulesoft.com/anypoint-security/asm-secret-group-creation-task)

- [Add a TLS Context](https://docs.mulesoft.com/anypoint-security/secret-group-add-tls-context)
