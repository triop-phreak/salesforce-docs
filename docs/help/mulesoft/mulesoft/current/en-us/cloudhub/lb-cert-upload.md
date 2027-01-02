---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7b1d3bfb939b41194067ade8450e4192816f1ab466014c192b065cc0e085e3aa
title: Add Certificates to a Dedicated Load Balancer
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub/lb-cert-upload.md
canonical_url: https://docs.mulesoft.com/cloudhub/lb-cert-upload
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7306d6de095bc5903105c9dd5594da92eb2066c416c0a2dc9181a6e52496b043
description: MuleSoft Documentation Site
products:
  - CloudHub
latest: true
---
---
product: CloudHub
---

# Add Certificates to a Dedicated Load Balancer

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

When you create a Dedicated Load Balancer (DLB), add at least one certificate. You can add more
certificates to a DLB by using Runtime Manager or the command-line interface (CLI).

Store the certificate in one unencrypted, PEM-encoded file. The DLB supports Unix LF and Windows
CRLF line endings. If you migrate a certificate created with Windows tools, remove all
`Bag Attributes` and `Key Attributes`.

Include the full certificate chain in order, starting with the leaf certificate followed by any
intermediate certificates. Don’t place a root or intermediate certificate before the leaf
certificate.

Leaf (server) certificate

Your primary SSL certificate, such as `your_domain_name.crt`.

Intermediate certificates

Intermediate certificates from your Certificate Authority (CA), such as `DigiCertCA.crt`. If you
have multiple intermediate certificates, add each one in its own certificate block.

```text
-----BEGIN CERTIFICATE-----
<leaf certificate>
-----END CERTIFICATE-----
-----BEGIN CERTIFICATE-----
<first intermediate certificate>
-----END CERTIFICATE-----
-----BEGIN CERTIFICATE-----
<second intermediate certificate (if present)>
-----END CERTIFICATE-----
```

Including the root certificate in the server certificate chain isn’t required, but include the ASCII
armor (`-----BEGIN CERTIFICATE-----` and `-----END CERTIFICATE-----`) for each certificate.

## Client Certificate Validation with mTLS

If you configure the DLB to validate client certificates with mutual TLS (mTLS), upload a Client CA
certificate file in the SSL endpoint configuration. The DLB uses this file to validate the client
certificate presented during the TLS handshake.

If the client certificate is signed by a certificate authority (CA):

- Upload the intermediate and root CA certificates that issued the client certificate.

- Include the full CA chain up to the root because a non-self-signed leaf certificate alone fails
  validation.

- If the intermediate or root CA certificate is missing from the Client CA file, the DLB can’t
  validate the client certificate and returns a `400 Bad Request` error with the
  `SSL certificate error` message before the request reaches your Mule application.

If the client certificate is self-signed, upload the client certificate itself as the Client CA
certificate.

Include the root certificate and intermediate certificates in any order in the Client CA certificate
file because the file functions as a trust store.

If you upload certificate revocation lists (CRLs), include one CRL for each client CA certificate in
the same order that the certificates appear in the CA file.

See [Configure SSL Endpoints](https://docs.mulesoft.com/cloudhub/lb-ssl-endpoints).

## Add a Certificate to an Existing Load Balancer

You can add a certificate to an existing DLB using Runtime Manager or the command-line interface.

To add a certificate using Runtime Manager:

1.  From Anypoint Platform, click **Runtime Manager**.

2.  Click **Load Balancers**, and then click the load balancer name.

3.  In the **Certificates** tab, click **Add certificate**.

    ![Add certificate option in the load balancer settings page](/mulesoft/current/en-us/cloudhub/_images/lb-cert-upload-update.png)

    Figure 1. The arrow shows the **Add certificate** option in the **Certificates** tab.

4.  Select **Choose File** to upload the public key and private key files, such as:

    - Public key file

      A PEM file that includes both the server certificate and the intermediate CA certificate, for
      example, `example-com-crt.pem`

    - Private key file

      A PEM file that contains a passphrase-less private key, for example,
      `example-com-private-noencrypt.pem`

      To create the passphrase-less file, run a command like the following:

      ```console
      openssl rsa -in example-com-private.pem -out example-com-private_noencrypt.pem
      ```

5.  Click **Save Certificate**.

To add a certificate to an existing DLB using the CLI:

```console
cloudhub load-balancer ssl-endpoint add myLB_name example-com-crt.pem example-com-private.pem
```

## Replace a Certificate on an Existing Load Balancer

You can replace a certificate on an existing DLB when the certificate is expiring or needs to be
updated.

To replace a certificate using Runtime Manager:

1.  From Anypoint Platform, click **Runtime Manager**.

2.  Click **Load Balancers**, and then click the load balancer name.

3.  In the **Certificates** tab, click the certificate name.

4.  Select **Choose File** to upload the public key and private key files, such as:

    - Public key file

      A PEM file that includes both the server certificate and the intermediate CA certificate, for
      example, `new-example-com-crt.pem`

    - Private key file:

      A PEM file that contains a passphrase-less private key, for example,
      `new-example-com-private-noencrypt.pem`

      To create the passphrase-less file, run a command like the following:

      ```console
      openssl rsa -in new-example-com-private.pem -out new-example-com-private_noencrypt.pem
      ```

5.  Click **Done Editing**.

6.  Click **Apply Changes**.

> [!NOTE] Certificate changes typically complete in 3–5 minutes while the DLB rolls out new workers
> and drains the old ones. During this time, the DLB is in Starting state and continues serving the
> previous certificate until the new workers are running.

## Troubleshooting Certificate Issues

Use this table to troubleshoot common Dedicated Load Balancer (DLB) certificate and connectivity
issues.

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>Solution</th></tr></thead><tbody><tr><td><p>SSL handshake failure immediately after certificate renewal</p></td><td><p>Verify that the certificate chain is in the correct order: leaf certificate first, followed by intermediate certificates. A misordered chain is rejected during upload with an error such as <code>invalid public certificate common name</code>. If the chain is out of order, rebuild and reupload the PEM file in the correct order. If the upload succeeds but the handshake fails, the intermediate certificate is typically missing, so include the full chain.</p></td></tr><tr><td><p><code>400 Bad Request</code> error during mutual TLS (mTLS) client certificate validation</p></td><td><p>Verify that the Client Certificate Authority (CA) certificate file on the SSL endpoint includes all intermediate and root CA certificates needed to validate the client certificate. If any of these certificates are missing, the DLB can’t validate the client certificate and returns a <code>400</code> error before the request reaches your Mule application. Add the missing certificates to the Client CA certificate file and reupload the file.</p></td></tr><tr><td><p>DLB stays in Starting state, or certificate changes don’t apply</p></td><td><p>Verify that new DLB workers can reach operating system package repositories and Amazon S3 during startup. Restricted Virtual Private Cloud (VPC) egress, such as a default route to an on-premises network without an S3 gateway endpoint, prevents workers from starting. Add an S3 gateway endpoint or update egress rules for the required connectivity.</p></td></tr></tbody></table>

## See Also

- [Configure SSL Endpoints](https://docs.mulesoft.com/cloudhub/lb-ssl-endpoints)

- [Create a Load Balancer with Runtime Manager](https://docs.mulesoft.com/cloudhub/lb-create-arm)

- [Create a Load Balancer with the Anypoint Platform CLI](https://docs.mulesoft.com/cloudhub/lb-create-cli)

- [cloudhub load-balancer ssl-endpoint add](https://docs.mulesoft.com/cloudhub/cloudhub-cli#cloudhub-load-balancer-ssl-endpoint-add)
