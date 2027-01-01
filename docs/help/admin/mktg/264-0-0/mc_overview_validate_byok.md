---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 396de1860bf4b79d8fd40796425e1cd4603ceb51a81b42618e4b2aeb1ad2e22d
title: Validate Your Own Encryption Key
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_validate_byok.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_validate_byok.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66791e032643f3c8efe214687f14afafa398c7e8af8ba80334061b0299a84325
description: You can perform this process outside of Marketing Cloud Engagement to troubleshoot key wrapping procedures to ensure you used the correct algorithms.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Validate Your Own Encryption Key

You can perform this process outside of Marketing Cloud Engagement to troubleshoot key wrapping procedures to ensure you used the correct algorithms.

Install a [patched version of OpenSSL](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_byok_openssl.htm&language=en_US) that enables AES Key Wrap Pad and a copy of xxd to perform these steps.

1. In your command-line interface, generate a private wrapping key and extract the public key information. The salesforce\_rsa\_pub2 file contains the RSA public wrapping key. Use this key instead of the public key normally obtained from Engagement.
    
    Command:
    
    ```
    openssl genrsa -out wrappingkeyprivate.pem 4096
    openssl rsa -in wrappingkeyprivate.pem -outform PEM -pubout -out salesforce_rsa_pub2
    ```
2. [Generate a new key, key wrapping, and Base64 encoding](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_create_byok.htm&release=264.0.0&type=5 "You can create an encryption key in Marketing Cloud Engagement, using multiple keys for the creation and wrapping process. You provide the wrapped version of the Intermediate Key and Private Key. Use Base64 encoding for the wrapped keys before you import them."). Use the salesforce\_rsa\_pub2 wrapping key from Step 1.
3. Base64 decode the intermediate key to obtain the oaep\_wrapped\_intermediate\_aes\_key2 wrapped intermediate key.
    
    Command:
    
    ```
    openssl base64 -d -in oaep_wrapped_intermediate_aes_key.b64 -out oaep_wrapped_intermediate_aes_key2
    ```
4. Unwrap the intermediate key and produce the aeskey2.bin unwrapped intermediate key. If the file size isn’t 32 bytes, ensure that you generated a 256-bit AES key in Step 2.
    
    Command:
    
    ```
    openssl pkeyutl -in oaep_wrapped_intermediate_aes_key2 -decrypt -inkey wrappingkeyprivate.pem -pkeyopt rsa_padding_mode:oaep -pkeyopt rsa_oaep_md:sha256 -pkeyopt rsa_mgf1_md:sha256 > aeskey2.bin
    ```
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note A failed command can indicate a problem with the intermediate key wrapping process in Step 2. Use SHA-256 for the hash function and the mask generation function when wrapping the RSA OAEP.
5. Convert the intermediate key binary file into the aeskey2.hex file.
    
    Command:
    
    ```
    xxd -plain -c 100 aeskey2.bin > aeskey2.hex
    SET /P AES_KEY=<aeskey2.hex
    ```
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note To view the hex format, enter type aeskey.hex in Command Prompt or cat aeskey.hex in bash. Expect your value to match this sample output of 137c4fe6a7d08341e7756fd02050fff513e1d92ff464c35977d650b81f67a73f
6. Base64 decode the aes\_wrapped\_user\_rsa\_key2 private key.
    
    Command:
    
    ```
    openssl base64 -d -in aes_wrapped_user_rsa_key.b64 -out aes_wrapped_user_rsa_key2
    ```
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note If this command fails, review the Base64 encoding process from Step 2.
7. Unwrap the private key to the customer\_key2.der file. You can use the AES key value from step 5 in the command when replacing the <YOURAESKEYVALUE> string.
    
    Command:
    
    ```
    openssl enc -d -id-aes256-wrap-pad -nosalt -in aes_wrapped_user_rsa_key2 -K %AES_KEY% -iv A65959A6 > customer_key2.der
    ```
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note If this command fails, ensure you used AES Key Wrap with Padding format in Step 2.
8. Validate the private key.
    
    Command:
    
    ```
    openssl rsa -inform DER -in customer_key2.der -check
    ```
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note If the command displays the private key value, your validation is successful. Otherwise, review the generation and wrapping process in Step 2 for errors.