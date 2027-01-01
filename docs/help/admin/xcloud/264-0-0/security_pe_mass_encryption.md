---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f7e4c25daa425b8bafff830c5eb0af88e5bfa2d29eb6541038b415ba15126e2
title: Synchronize Your Data Encryption with the Background Encryption Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_mass_encryption.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_mass_encryption.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b33d0fcede1aad595de9b70fcd9c4f8816643962e6302082d8d666aa9559469a
description: Periodically, you change your encryption policy. Or you rotate your keys. To get the most protection out of your encryption strategy with Shield Platform Encryption, synchronize new and existing encrypted data under your most recent encryption policy and keys. You can do this yourself or ask Salesforce for help.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Synchronize Your Data Encryption with the Background Encryption Service

Periodically, you change your encryption policy. Or you rotate your keys. To get the most protection out of your encryption strategy with Shield Platform Encryption, synchronize new and existing encrypted data under your most recent encryption policy and keys. You can do this yourself or ask Salesforce for help.

When a change occurs, you have options for keeping your encryption policy up to date. You can synchronize most standard and custom field data yourself from the Encryption Statistics and Data Sync page in Setup. For all other data, Salesforce is here to help ensure data alignment with your latest encryption policy and tenant secret.

## When We Do and Don’t Automatically Encrypt Your Data

- When you turn on encryption for specific fields or other data, newly created and edited data are automatically encrypted with the most recent key.
- Data that’s already in your org doesn’t automatically get encrypted. Our background encryption service takes care of that on request.
- When you change your tenant secret as part of your key rotation strategy, data that’s already encrypted remains encrypted with the old tenant secret. Our background encryption service can update it on request. And don’t worry, you always have access to your data as long as you don’t destroy the old, archived keys.
- If you turn off encryption, data that’s already there is automatically decrypted based on the relevant key. Any functionality impacted by having encrypted data is restored.
- If Salesforce support re-encrypts your data with a new key, any data that was encrypted with the destroyed key is skipped. To access data encrypted with a destroyed key, import a backup of the destroyed key.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Note: Synchronizing your data encryption doesn’t modify the record LastModifiedDate or LastModifiedById timestamps. It doesn’t execute triggers, validation rules, workflow rules, or any other automated service. However, it does modify the SystemModStamp.

## What You Can Synchronize Yourself

You can synchronize most encrypted data yourself from the Encryption Statistics page in Setup. Self-service background encryption synchronizes:

- Standard and custom fields
- The Attachment—Content Body field
- Field history and feed tracking changes when the **Encrypt Field History and Feed Tracking Values** setting is turned on

Review specific tradeoffs for background sync with encryption in [General Shield Platform Encryption Considerations](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_considerations_general.htm&release=264.0.0&type=5 "These considerations apply to all data that you encrypt by using Shield Platform Encryption."), in the section Self-Service Background Encryption in Salesforce Help.

## Database Encryption Synchronization

Database encryption operates on database fragments, which are encrypted with their own DEKs (derived from your database encryption tenant secret). As your users add and modify data, it’s reorganized into new immutable fragments, thereby re-encrypting the data in these fragments with the latest key. This process is organic and gradual. Therefore, synchronizing your data doesn’t apply. To learn more, see the [Shield Platform Encryption Architecture Guide](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/security_shield_platform_encryption.pdf).

## How to Request Background Encryption Service from Salesforce Customer Support

If you can't sync data yourself, contact Salesforce Customer Support for help. Keep these tips in mind when asking for help with syncing your data.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:75%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76838e124">Tip</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76838e127">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Tip" class="slds-cell-wrap" style="vertical-align:top;" headers="d76838e124 ">Allow lead time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76838e127 ">Contact Salesforce support 2–3 business days before you need the background
              encryption completed. The time to complete the process varies based on the volume of
              data. It could take several days.</td>

          </tr>
          <tr class="">
            <td data-label="Tip" class="slds-cell-wrap" style="vertical-align:top;" headers="d76838e124 ">Specify the data</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76838e127 ">Provide the list of objects, field names, and data elements that you want
              encrypted or re-encrypted.</td>

          </tr>
          <tr class="">
            <td data-label="Tip" class="slds-cell-wrap" style="vertical-align:top;" headers="d76838e124 ">Verify the list</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76838e127 ">
              <p>Verify that this list matches what's encrypted in Setup. </p>
              <ul>
                <li>Data elements selected on the Encryption Policy page</li>

                <li>Standard fields selected on the Encrypt Standard Fields page</li>

                <li>Custom fields you selected for encryption on the Field Definition page</li>

              </ul>
              <p style="margin-bottom:0;">Also check that your field values aren't too long for encryption.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Tip" class="slds-cell-wrap" style="vertical-align:top;" headers="d76838e124 ">Include files and attachments?</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76838e127 ">Encryption for files and attachments is all or nothing. You don't have to
              specify which ones.</td>

          </tr>
          <tr class="">
            <td data-label="Tip" class="slds-cell-wrap" style="vertical-align:top;" headers="d76838e124 ">Include history and feed data?</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76838e127 ">Specify whether you want the corresponding field history and feed data
              encrypted.</td>

          </tr>
          <tr class="">
            <td data-label="Tip" class="slds-cell-wrap" style="vertical-align:top;" headers="d76838e124 ">Choose a time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76838e127 ">Salesforce Customer Support can run the background encryption service Monday
              through Friday between 6 AM and 5 PM in your time zone.</td>

          </tr>
        </tbody>
      </table>

If you’re not sure which data is already encrypted, visit the Encryption Statistics page, which keeps a record of all fields that you have encrypted.

## What if You Destroyed Your Key?

If your encryption key has been destroyed, your data can’t be automatically decrypted. You have some options for handling this data.

- Re-import the destroyed key from a backup, then ask Salesforce Customer Support to synchronize your data with your encryption policy.
- Delete all the data that was encrypted with the destroyed key, then ask Salesforce Customer Support to synchronize your data.
- Ask Salesforce Customer Support to mass overwrite the data that was encrypted with the destroyed key with "?????".

Keep these points in mind when disabling encryption on data encrypted with destroyed material.

- When you disable encryption for files that were encrypted with a key that’s been destroyed, the files don’t automatically go away. You can ask Salesforce support to delete the files.
- The automatic decryption process takes longer when you disable encryption on fields encrypted with a key that’s been destroyed. Salesforce notifies you by email when the process finishes.

- **[Sync Data with Self-Service Background Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_stats_sync.htm&release=264.0.0&type=5)**  
    Synchronizing your data with your active key material keeps your encryption policy up to date. You can sync data in standard and custom fields, the Attachment—Content Body field, and for field history and feed tracking changes from the Encryption Statistics and Data Sync page in Setup. To synchronize all other encrypted data, contact Salesforce Customer Support.

#### See Also

- [General Shield Platform Encryption Considerations](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_considerations_general.htm&release=264.0.0&type=5 "These considerations apply to all data that you encrypt by using Shield Platform Encryption.")
- [Field Limits with Shield Platform Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_considerations_standard_fields.htm&release=264.0.0&type=5 "It’s good practice to use validation rules to enforce these field limits. In addition, because encrypted content is often longer than its ciphertext, encrypting a field can impose further limits on the values that you store in that field. Therefore, test your field limits in longer fields, such as Address and Subject, and on any encrypted field that contains non-ASCII values such as Chinese, Japanese, or Korean-encoded data.")
- [Disable Encryption on Fields](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_disable_encryption.htm&release=264.0.0&type=5 "You can disable Shield Platform Encryption for fields, files, or both. You can turn field encryption on or off individually, but file encryption is all or nothing.")