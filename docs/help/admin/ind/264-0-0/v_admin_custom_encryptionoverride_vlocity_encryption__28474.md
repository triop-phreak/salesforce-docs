---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0df7052968a664f369384d64d0d0ad8ae4a4b8324a82d376a8ee8debf2c3c6c
title: Custom Encryption (Override Vlocity Encryption)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_custom_encryptionoverride_vlocity_encryption__28474.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_custom_encryptionoverride_vlocity_encryption__28474.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd0ec846378ed048ee2b353a0da8dbf9d93afff83c05206ab56d8df43af65d11
description: The Vlocity encryption is required to interact with Vlocity solutions that use encryption (for example, Guest User calling CPQ APIs, INS APIs, CLM, etc.). But you can implement your encryption solution and hook to the Vlocity encryption so both Vlocity and your APIs use the same encryption.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Custom Encryption (Override Vlocity Encryption)

The Vlocity encryption is required to interact with Vlocity solutions that use encryption (for example, Guest User calling CPQ APIs, INS APIs, CLM, etc.). But you can implement your encryption solution and hook to the Vlocity encryption so both Vlocity and your APIs use the same encryption.

1. Open **Setup > Custom Settings > Custom Class Implementation**.
2. Add a new implementation with VlocUserSecurity for **Name** and with **Class Name** set to the custom encryption solution (must implement the Vlocity Open Interface).
    
    ![Custom class screen with name for guest user encryption](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/guest_user_custom_class_encrypt.png)
3. Create your custom class as per the example below.
    
    In the example, pay attention to the Method Names Vlocity calls, the input keys passed, and the expected output keys. If you copy the code example, update the namespace in the code.
    
    ```
    global with sharing class CustomEncryptionClass implements vlocity_cmt.VlocityOpenInterface2
    {
       public Boolean invokeMethod(
           String methodName,
           Map<String, Object> inputs,
           Map<String, Object> outputs,
           Map<String, Object> options)
       {
           try {
               // Vlocity will call the methodName encryptForUser for encryption
               if (methodName == 'encryptForUser') {
                   return encrypt(inputs, outputs, options);
               }
               // Vlocity will call the methodName decryptForUser for decryption
               if (methodName == 'decryptForUser') {
                   return decrypt(inputs, outputs, options);
               }
           } catch (Exception e) {
               outputs.put('Error', e.getMessage());
               outputs.put('ErrorLine', e.getLineNumber());
               outputs.put('ErrorType', e.getTypeName());
               outputs.put('MethodName', methodName);
           }
            return false;
       }
        private Boolean encrypt(
           Map<String,Object> inputs,
           Map<String,Object> outputs,
           Map<String,Object> options)
       {
           // Vlocity will send 2 parameters: unencryptedString and userId (the user id is sent but it's not required)
           String unencryptedString = (String) inputs.get('unencryptedString');
           //Id userId = (Id) inputs.get('userId'); // Not required if not part of your encryption logic
    
             // <Your encryption code here>
           String encryptedString = <encrypted string from your code>;
             // Vlocity expects the encrypted string to be in the node encryptedString
           outputs.put('encryptedString', encryptedString);
           return true;
       }
        private String decrypt(
           Map<String,Object> inputs,
           Map<String,Object> outputs,
           Map<String,Object> options)
       {
           // Vlocity will send 2 parameters: encryptedString and userId (the user id is sent but it's not required)
           String encryptedString = (String) inputs.get('encryptedString');
           //Id userId = (Id) inputs.get('userId'); // Not required if not part of your decryption logic
    
             // <Your decryption code here>
           String decryptedString = <decrypted string from your code>;
             // Vlocity expects the decrypted string to be in the node decryptedString
           outputs.put('decryptedString', decryptedString);
           return true;
       }
    }
    ```