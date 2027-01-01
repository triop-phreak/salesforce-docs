---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d08cd692ab39ebbbf2f9564ee8f3d7e684cba51306cc294a84f9a4d822ac49f
title: UserSecurity Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_usersecurity_class_28364.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_usersecurity_class_28364.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90d87ec819dba8719289991f45d10f349f922974d719f7a9368e554c60853ce6
description: Decrypts and encrypts data strings for guest users. The class encrypts using AES-256 and returns it URL-safe encoded.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# UserSecurity Class

Decrypts and encrypts data strings for guest users. The class encrypts using AES-256 and returns it URL-safe encoded.

## Namespace

This class is used across Vlocity products and uses the appropriate product namespace, such as `vlocity_cmt` or `vlocity_ins`.

`product_namespace`

## Signature

```
UserSecurity()
```

## Usage

The `UserSecurity` class is not a Vlocity Open Interface so you cannot easily expose it as an API. It’s only to be used internally in an Integration Procedure or a custom Apex. Before using the UserSecurity class, see Guest User Technical Details for important considerations, the available tools, and the high-level process.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_warning.png)

Warning

Using the `UserSecurity` class incorrectly can expose your encryption.

This class has the following requirements.

- Do NOT call it directly from an OmniScript or a Card.
- Do NOT include this class in any profile or permission set. It should not be called directly from a client.

## Methods

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d376345e110">
              <p style="margin-bottom:0;">Method Signature</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d376345e116">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Method Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d376345e110 ">
              <p style="margin-bottom:0;">static String decrypt(String
                encryptedAndEncodedString)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d376345e116 ">
              <p>Decrypts the input string and returns the decrypted
                string (which must be a string that was encrypted by this class).</p>
              <p style="margin-bottom:0;">If it can’t decrypt the string, it throws a <code>UserSecurityException</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Method Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d376345e110 ">
              <p style="margin-bottom:0;">static String decryptIfNecessary(String
                possiblyEncryptedString)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d376345e116 ">
              <p>Decrypts the input string if it’s a guest user that
                executes this Apex. Otherwise, it returns the same input string.</p>
              <p style="margin-bottom:0;">It calls the <code>decrypt</code> method as described above.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Method Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d376345e110 ">
              <p style="margin-bottom:0;">static String encrypt(String
                unencryptedStringValue)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d376345e116 ">
              <p>Encrypts the input string (AES-256) and returns it
                URL-safe encoded.</p>
              <p style="margin-bottom:0;">If the input string is empty, it returns Null.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Method Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d376345e110 ">
              <p style="margin-bottom:0;">static String encryptForUser(String
                unencryptedStringValue, Id userId)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d376345e116 ">
              <p>Do not use. Vlocity internal use only.</p>
              <p style="margin-bottom:0;">Generates an encryption key for each user (future
                use).</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Method Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d376345e110 ">
              <p style="margin-bottom:0;">static String encryptIfNecessary(String
                stringToEncrypt)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d376345e116 ">
              <p>Encrypts the input string if it’s a guest user that
                executes this Apex. Otherwise, it returns the same input string.</p>
              <p style="margin-bottom:0;">It calls the method <code>encrypt</code> as described
                above.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Method Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d376345e110 ">
              <p style="margin-bottom:0;">static Boolean isGuestHandlingEnabled()</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d376345e116 ">
              <p>Do not use. Vlocity internal use only.</p>
              <p style="margin-bottom:0;">Checks if a custom setting in CPQ is turned ON or
                OFF.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Method Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d376345e110 ">
              <p style="margin-bottom:0;">static Boolean isGuestUser()</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d376345e116 ">
              <p style="margin-bottom:0;">Checks if the user executing the Apex is a guest user
                (true) or another user (false).</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Method Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d376345e110 ">
              <p style="margin-bottom:0;">static Boolean treatCurrentUserAsGuest()</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d376345e116 ">
              <p>Do not use. Vlocity internal use only.</p>
              <p style="margin-bottom:0;">Checks if a custom setting in CPQ is turned ON or
                OFF.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Encrypt & Decrypt Remote Action in an Integration Procedure

This simple example code creates a Vlocity Open Interface and calls the encryption and decryption service using a Remote Action in an Integration Procedure.

In this example, you must enable Remote Action access control for security so that encryption/decryption can only be called inside an Integration Procedure or custom Apex.

If you copy this code, update the namespace.

```
global with sharing class InternalOnly_SecurityService implements 
vlocity_ins.VlocityOpenInterface2
{   public Boolean invokeMethod(
       String methodName,
       Map<String, Object> inputs,
       Map<String, Object> outputs,
       Map<String, Object> options)
   {
       try {
           if (methodName == 'encryptIfNecessary') {
               return encryptIfNecessary(inputs, outputs, options);
           }
           if (methodName == 'decryptIfNecessary') {
               return decryptIfNecessary(inputs, outputs, options);
           }
       } catch (Exception e) {
           outputs.put('Error', e.getMessage());
           outputs.put('ErrorLine', e.getLineNumber());
           outputs.put('ErrorType', e.getTypeName());
           outputs.put('MethodName', methodName);
       }
        return false;
   }
    private Boolean encryptIfNecessary(
       Map<String,Object> inputs,
       Map<String,Object> outputs,
       Map<String,Object> options)
   {
       String unencryptedString = (String) inputs.get('unencryptedString');
       outputs.put('encryptedStringIfNecessary', vlocity_ins.UserSecurity.encryptIfNecessary(unencryptedString));
       return true;
   }
    private Boolean decryptIfNecessary(
       Map<String,Object> inputs,
       Map<String,Object> outputs,
       Map<String,Object> options)
   {
       String possiblyEncryptedString = (String) inputs.get('possiblyEncryptedString');
       outputs.put('decryptedStringIfNecessary', vlocity_ins.UserSecurity.decryptIfNecessary(possiblyEncryptedString));
       return true;
   }
}
```

The following image shows an example of an Integration Procedure that uses the `decryptIfNecessary` and `encryptIfNecessary` methods.

![Integration procedure that uses the decryptIfNecessary method](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/guest_user_usersecurity_int_proc.png)