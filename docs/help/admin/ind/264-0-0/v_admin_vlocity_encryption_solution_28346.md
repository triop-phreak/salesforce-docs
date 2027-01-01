---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0333f3c1cb4280a79416ba61f45a70ddda8e175daa46b7806dcbb7ed14e5be7
title: Vlocity Encryption Solution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_vlocity_encryption_solution_28346.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_vlocity_encryption_solution_28346.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c72aa36d6cb4870604a31790b05f35bbe958e529c046101e26fca4099d30322d
description: Vlocity provides an encryption solution that follows Salesforce recommendations and that customers can leverage in their custom implementation. You don’t need to understand encryption, encoding, key management, and other technical aspects because Vlocity abstracted all that for you.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Vlocity Encryption Solution

Vlocity provides an encryption solution that follows Salesforce recommendations and that customers can leverage in their custom implementation. You don’t need to understand encryption, encoding, key management, and other technical aspects because Vlocity abstracted all that for you.

Vlocity encryption uses AES-256 and encodes URL safe. It uses one encryption key per org that is automatically generated the first time the encryption class is called. The encryption key is stored in a protected custom setting, so not even Admins have access to it. Only the Salesforce/Vlocity support case team can see it if the customer authorizes access (which requires subscriber log access).

If you want to rotate the encryption key, you can raise a case with Vlocity and ask to delete the Name **TheOneSettingsKey** in the protected custom setting called **UserEncryptionSettings**. The code automatically generates a new key when called. Any encrypted string inflight won’t work afterward as it would have been encrypted with the deleted key. So plan to do this at an appropriate time.

Another option (only for expert developers) is to overwrite Vlocity encryption solution completely and implement your custom encryption. Then hook it to the Vlocity encryption via the Vlocity Open Interface, as explained in Custom Encryption (Override Vlocity Encryption).

- **[UserSecurity Class](https://help.salesforce.com/s/articleView?id=ind.v_admin_usersecurity_class_28364.htm&release=264.0.0&type=5)**  
    Decrypts and encrypts data strings for guest users. The class encrypts using AES-256 and returns it URL-safe encoded.
- **[Custom Encryption (Override Vlocity Encryption)](https://help.salesforce.com/s/articleView?id=ind.v_admin_custom_encryptionoverride_vlocity_encryption__28474.htm&release=264.0.0&type=5)**  
    The Vlocity encryption is required to interact with Vlocity solutions that use encryption (for example, Guest User calling CPQ APIs, INS APIs, CLM, etc.). But you can implement your encryption solution and hook to the Vlocity encryption so both Vlocity and your APIs use the same encryption.