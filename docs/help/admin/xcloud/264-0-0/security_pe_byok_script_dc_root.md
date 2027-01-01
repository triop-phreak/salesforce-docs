---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee5edacaf1b6923b902985ffcb1866b571f936e694e76bbf48113ddbd6d0ea91
title: Sample Script for Generating BYOK Secrets for Archive, Backup & Recover Next, and Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_byok_script_dc_root.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_script_dc_root.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e8a5502d417693eb3f64e60a43ecff11d842ada024b9fc7e8eeea4f93b5355a
description: Shield Platform Encryption provides a script to help you upload customer-supplied key material for Archive, Backup & Recover Next, and Data 360 data. It creates a root key that you can then upload to Salesforce. The script generates a random number as your secret and uses the public key from the certificate to encrypt the secret.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Sample Script for Generating BYOK Secrets for Archive, Backup & Recover Next, and Data 360

Shield Platform Encryption provides a script to help you upload customer-supplied key material for Archive, Backup & Recover Next, and Data 360 data. It creates a root key that you can then upload to Salesforce. The script generates a random number as your secret and uses the public key from the certificate to encrypt the secret.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This script is different from the ones that you use for creating Bring Your Own Key (BYOK) material for field-level encryption, search index encryption, or Database Encryption. See [Sample Script for Generating a BYOK Tenant Secret](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_script.htm&release=264.0.0&type=5 "We provide a helper script that may be handy for preparing your tenant secret for upload. The script generates a random number as your tenant secret, calculates an SHA256 hash of the secret, and uses the public key from the certificate to encrypt the secret. This script is for creating a BYOK tenant secret only FLE, Files and Attachments, and Event Data.") and [Sample Script for Generating BYOK Secrets for Search and for Database Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_script_seas_tle.htm&release=264.0.0&type=5 "We’ve provided a script to help you upload your BYOK material for Search and for Database Encryption. It creates an uploadable DEK for Search, or an uploadable tennant secret for Database Encryption. The script generates a random number as your secret and uses the public key from the certificate to encrypt the secret.").

Before using this script, first [create a BYOK-compatible certificate and generate an import token](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_generate_cert.htm&release=264.0.0&type=5 "To encrypt data in Salesforce with Bring Your Own Key (BYOK) key material for any feature, such as field-level encryption or Search Encryption, use Salesforce to generate a 4096-bit RSA certificate. You can generate a self-signed or certificate-authority (CA) signed certificate. Each BYOK-compatible certificate’s private key is encrypted with a derived, org-specific tenant secret key."). You only need a self-signed certificate. After you upload your root key, Salesforce automatically deletes the certificate.

This script creates a single file named **EncryptedKeyMaterial.bin** that’s ready to upload. It’s wrapped and encoded to meet the Shield Platform Encryption requirements.

1. Create a file containing the script and save it in the same directory as the certificate and session token file you downloaded earlier.
2. Make sure that the script is executable with `chmod 775`.
    
    By default, the temporary files aren’t deleted. Uncomment the final line of the script to have them deleted automatically.
3. Run the script specifying the certificate name and session token file. For example, if you named your script `2025_dc_rootkeygen.sh`, and your certificate file is named `2025_dc_byok.crt`, run ./2025\_dc\_rootkeygen.sh 2025\_dc\_byok.crt.
4. The script generates one file named EncryptedKeyMaterial.bin.
    
    Upload EncryptedKeyMaterial.bin and the import token file for your self-signed certificate that you created earlier.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example

`2025_dc_rootkeygen.sh` file contents. You can run this script on Linux or MacOs systems.

This script generates a secure root key that’s compatible with Backup & Recover Next and Data 360 data stores. You provide the import token and certificate that you generated on the BYOK page.

- Check that a certificate name is passed in and that it’s retrievable. Exit on failure.
- Extract the public key from the certificate. Exit on failure.
- Create the actual key material (in this script we use a 32-bit random number) as a file named PlainTextKeyMaterial.bin.
- Use openssl to wrap (encrypt) the PlainTextKeyMaterial.bin file with the certificate public key using the RSAES\_OAEP\_SHA\_256 and RSA\_4096 wrapping protocols. This process produces the EncryptedKeyMaterial.bin file.
- Optionally delete the interim plaintext files and the PublicKey.b64 input file.

You can then upload the EncryptedKeyMaterial.bin file and original import token to Salesforce.

```
#!/bin/bash
## BYOK for Archive, Backup & Recover Next, or Data 360 sample script to generate and prepare a root key for upload.
## Pass in as parameter: Certificate file (.crt) downloaded from the
##  Generate Certificate page (referred in this script as certificate.crt or CERT_FILE).

## Validate input parameter
if [ -z "$1" ]; then
    echo "Error: Please provide a certificate file as parameter."
    echo "Usage: ./2025_dc_rootkeygen.sh certificate.crt."
    exit 1
fi

if [ ! -f "$1" ]; then
    echo "Error: File '$1' not found."
    exit 1
fi

CERT_FILE="$1"
PUBLIC_KEY_FILE="public_key.pem"

## Step 1: Extract public key from certificate
echo "Extracting public key from certificate..."
openssl x509 -in "$CERT_FILE" -pubkey -noout > "$PUBLIC_KEY_FILE"

if [ $? -ne 0 ]; then
    echo "Error: Failed to extract public key from certificate."
    exit 1
fi

echo "Public key extracted to $PUBLIC_KEY_FILE."

## 3.0 Generate Key material as PlaintextKeyMaterial.bin
openssl rand -out PlaintextKeyMaterial.bin 32

## 3.1 wrap key material
# Note: we are using RSAES_OAEP_SHA_256 and RSA_4096 for wrapping
# Using PEM format public key directly
openssl pkeyutl \
    -encrypt \
    -in PlaintextKeyMaterial.bin \
    -out EncryptedKeyMaterial.bin \
    -inkey "$PUBLIC_KEY_FILE" \
    -keyform PEM \
    -pubin \
    -pkeyopt rsa_padding_mode:oaep \
    -pkeyopt rsa_oaep_md:sha256 \
    -pkeyopt rsa_mgf1_md:sha256

echo "=== Output file:"
echo "    EncryptedKeyMaterial.bin created." 

## Optional cleanup. Remove the # from the next two lines if you want to delete the files automatically
# rm PlaintextKeyMaterial.bin
# rm "$PUBLIC_KEY_FILE"
```