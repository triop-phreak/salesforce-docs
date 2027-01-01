---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa98b747189f13b6e2dbf86d82ad058fba0890d18132ff3cd364cf791c795c23
title: Sample Script for Generating BYOK Secrets for Search and for Database Encryption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_byok_script_seas_tle.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_script_seas_tle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd58c22fcf209c3947d0d19b9d8636d8804e39ae29fcd4d25e9b2c14c10c1290
description: We’ve provided a script to help you upload your BYOK material for Search and for Database Encryption. It creates an uploadable DEK for Search, or an uploadable tennant secret for Database Encryption. The script generates a random number as your secret and uses the public key from the certificate to encrypt the secret.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Sample Script for Generating BYOK Secrets for Search and for Database Encryption

We’ve provided a script to help you upload your BYOK material for Search and for Database Encryption. It creates an uploadable DEK for Search, or an uploadable tennant secret for Database Encryption. The script generates a random number as your secret and uses the public key from the certificate to encrypt the secret.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note You can use a secret as a BYOK key only one time. If you need multiple BYOK keys (for example, one for Search and one for Database Encryption), you need to use a unique secret for each one. Also, this script is different from the one you use for creating BYOK material for your Tenant Secret. Refer to "[Sample Script for Generating a BYOK Tenant Secret](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_script.htm&release=264.0.0&type=5 "We provide a helper script that may be handy for preparing your tenant secret for upload. The script generates a random number as your tenant secret, calculates an SHA256 hash of the secret, and uses the public key from the certificate to encrypt the secret. This script is for creating a BYOK tenant secret only FLE, Files and Attachments, and Event Data.")" if you need to create one of those instead.

You will need to [create a BYOK-compatible certificate and generate a session token](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_generate_cert.htm&release=264.0.0&type=5 "To encrypt data in Salesforce with Bring Your Own Key (BYOK) key material for any feature, such as field-level encryption or Search Encryption, use Salesforce to generate a 4096-bit RSA certificate. You can generate a self-signed or certificate-authority (CA) signed certificate. Each BYOK-compatible certificate’s private key is encrypted with a derived, org-specific tenant secret key.") before you can use this script. For Database Encryption and Search Index Encryption, you only need a self-signed certificate.

The script creates a single file named **payload.bin** that is ready to upload for use as a BYOK for Search Index or Database Encryption. It is wrapped and encoded as per the requirements for BYOK key material of this type. It creates a DEK for Search Index encryption, and a tenant secret for Database Encryption.

1. Create a file containing the script and save it in the same directory as the certificate and session token file you downloaded earlier.
2. Make sure the script is executable with `chmod 775`.
    
    By default, the temporary files are not deleted. Uncomment the final line of the script to have them deleted automatically.
3. Run the script specifying the certificate name and session token file. For example, if you named your script `2025_search_secretgen.sh`, and your certificate file is named `2025_search.crt` then you would run the following: ./2025\_search\_secretgen.sh 2025\_search.crt.
4. The script generates one file named payload.bin.
    
    Upload payload.bin and the session token file for your self-signed certificate that you created earlier.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example

`2025_search_secretgen.sh` file contents. You can run this script on Linux or MacOs systems.

This script generates a secure key for Salesforce Shield Platform Encryption using a process called Bring Your Own Key (BYOK). It starts by extracting a public key from a Salesforce certificate. Then, it creates two random AES keys: one temporary key and one "customer" key. The temporary key is encrypted using the public key and a strong encryption scheme (RSA-OAEP with SHA-512). This encrypted temporary key is then used to wrap the customer key using another encryption scheme (AES Key Wrap with Padding). Finally, the script combines the encrypted temporary key and the wrapped customer key into a single payload and encodes it in base64 format. This payload can then be uploaded to Salesforce to securely encrypt sensitive data.

```
#!/bin/bash
set -euo pipefail

CERT_IN="$1"
OPENSSL="openssl"

# Extract public key from X.509 certificate
$OPENSSL x509 -in "$CERT_IN" -pubkey -noout > byok_public_key.pem

# Generate a random temporary AES key (256 bits)
$OPENSSL rand -out temp_aes_key.bin 32

# Encrypt the temp AES key using RSA-OAEP with SHA-512
$OPENSSL pkeyutl -encrypt \
  -pubin \
  -inkey byok_public_key.pem \
  -in temp_aes_key.bin \
  -out temp_key_wrapped.bin \
  -pkeyopt rsa_padding_mode:oaep \
  -pkeyopt rsa_oaep_md:sha512 \
  -pkeyopt rsa_mgf1_md:sha512

# Generate the actual target AES key to be wrapped
$OPENSSL rand -out target_aes_key.bin 32

# Convert temp AES key to hex format for the -K parameter
KEY_HEX=$(hexdump -v -e '/1 "%02x"' < temp_aes_key.bin)

# AES Key Wrap with Padding using OpenSSL 3.x
$OPENSSL enc -id-aes256-wrap-pad \
  -iv A65959A6 \
  -K "$KEY_HEX" \
  -in target_aes_key.bin \
  -out target_key_wrapped.bin

# Combine both parts into final payload
cat temp_key_wrapped.bin target_key_wrapped.bin > payload.bin

# Cleanup
rm "$CERT_IN" byok_public_key.pem temp_aes_key.bin target_aes_key.bin temp_key_wrapped.bin target_key_wrapped.bin
```