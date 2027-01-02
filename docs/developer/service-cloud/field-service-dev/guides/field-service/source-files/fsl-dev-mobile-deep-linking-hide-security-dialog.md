---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27dcb61b7bec2ebef5053359362a4c4003f5d7372ff2c781bd43342520a80bb0
title: Hide Deep Linking Security Dialog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/fsl-dev-mobile-deep-linking-hide-security-dialog.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-dev-mobile-deep-linking-hide-security-dialog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1187ff494f32e8d8f8d60066f53cf646410fb9d5528d90af8d32f95394605e6e
products:
  - Field Service
---

# Hide Deep Linking Security Dialog

Each time a user opens a deep link to an action from the Field Service mobile app, a security dialog prompts the user to confirm the action. You can hide this Launch action? dialog by configuring the deep link URL with a security key.

![Launch Action dialog](https://developer.salesforce.com/media/field-service-dev/fsl_dev_deep_linking.png)

Complete these steps to configure the security key.

**Step 1: Create a private and public key**

1.  For Linux/Mac, run these commands in the terminal to create a private and public key. The .pem key files are created in the folder where you execute the commands.

    **note:** We don’t officially support Apex for signing the keys, but if you’re signing deep links in Apex, try using the ECDSA-SHA256 algorithm.

    ```nolang
    openssl ecparam -genkey -name prime256v1 -noout -out private.pem
    openssl ec -in private.pem -pubout -out public.pem
    ```

2.  Keep a copy of the private.pem and public.pem files so that you can sign URLs in the future without generating new key pairs. The private.pem file contains the security key.
3.  Open the public.pem file, and copy the public key, excluding the header and footer and without spaces or a new line. Here’s a sample public key.

    ```nolang
    MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEkvkDcFieJenYABN8wOLlE2VomNt2
    9/tcTyj+B06ZndRkTjs7+XwrjHe/wOZvjkdYvewhIByLI6uDTYZixDhO1A==
    ```

4.  Copy the public key into the Advanced Permissions section of the Field Service Settings UI. This step is required to turn on this feature.

    ![Advanced Permissions in the Field Service Settings UI](https://developer.salesforce.com/media/field-service-dev/fsl_dev_advancedpermissions.png)


**Step 2: Sign the deep link URL**

1.  In the terminal, change the directory to the folder containing the private.pem file.
2.  Generate the deep link URL, and copy it to your clipboard.

    ```nolang
    // Base URL.
    com.salesforce.fieldservice://v1/sObject/<id>/<action>
    
    // URL with additional query parameters.
    com.salesforce.fieldservice://v1/sobject/<id>/<action>?param1=value1&param1=value2
    ```

3.  To create a signature using the private key, run this command.

    ```nolang
    pbpaste | openssl dgst -sha256 -sign private.pem | openssl base64 | tr '/+' '_-' | tr -d '=' | tr -d '\n' | pbcopy
    ```

    The command creates a signature using OpenSSL and Base64 encoding. Here’s a breakdown of the command parts.

    -   The `pbpaste` command pastes from the pasteboard.
    -   The `openssl dgst` command creates a hash with the sha256 algorithm signed by the private key.
    -   The `openssl` command makes that the output base64 encoded.
    -   The `tr` command replaces "/+" characters with "\_-", and then deletes all "=" characters and new line characters “\\n”.
    -   The `pbcopy` command copies the output back to the pasteboard.
    If you’re using a dynamic deep link URL, generate a new signature for each unique set of URL parameter values. The signature is unique for a URL string. For example, if the `<id>` parameter is dynamic, generate a new signature when the `<id>` value changes.

4.  Sign the deep link URL by adding the query parameter `__signature=<sig>` to the end of the URL. Replace `<sig>` with the signature, which you can paste from your clipboard. If you have additional query parameters, place the signature parameter after them.

    ```nolang
    // Signed URL.
    com.salesforce.fieldservice://v1/sObject/<id>/<action>?__signature=<sig>
    
    // Signed URL with additional query parameters.
    com.salesforce.fieldservice://v1/sobject/<id>/<action>?param1=value1&param1=value2&__signature=<sig>
    ```


Now you can send the deep link URL with the signature as before. When the technician clicks the URL, the deep link opens in the Field Service app. The app verifies the signature using the public key. If the public key hash matches, the URL is loaded without the Launch action? dialog. If the public key hash doesn’t match, the user must confirm the action.

