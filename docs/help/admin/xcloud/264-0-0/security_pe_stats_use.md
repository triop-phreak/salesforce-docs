---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 351efc0a4b7e9ce02bb1e551cd71e78f5626a2d14639dd90dc3563f595d58fab
title: Interpret and Use Encryption Statistics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_stats_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_stats_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac96c3fb4c128a30e26b83a512f0b82790ca62bee0170ec6c5ace07923c3746f
description: The Encryption Statistics page in Setup offers a snapshot of your encrypted data. Use this information to make informed decisions about managing your encrypted data.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Interpret and Use Encryption Statistics

The Encryption Statistics page in Setup offers a snapshot of your encrypted data. Use this information to make informed decisions about managing your encrypted data.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available as an add-on subscription in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Requires purchasing Salesforce Shield. Available in <strong>Developer</strong> Edition at no charge.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic and Lightning Experience.</td></tr></tbody></table>

The page offers three views of your encrypted data: summary cards for encrypted data categories, a field-level encryption summary panel, and an encrypted field detail view.

## Summary Cards

Shield Platform Encryption encrypts some compatible databases in bulk, such as Database Encryption, search indexes, and Data 360. Summary cards show encryption information for these databases, including whether encryption is turned on. When an encryption key is present, the summary cards show if it’s encrypting data, the status of that key, and when it was last rotated.

![Cards listing summary statistics about databases encrypted in bulk by a single key.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/security_pe_stats_cards.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Bulk Encryption Stages">
        <caption>Bulk Encryption Stages</caption>
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d35338e94">Stage</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d35338e97">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d35338e94 ">
              <div style="text-align:left;">
                <img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/security_pe_stats_yes.png" alt="Icon: Shield Encryption is enabled.">
              </div>
              <p style="margin-bottom:0;">Shield Encryption Enabled</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d35338e97 ">The admin has enabled encryption for the feature. Highlighted with a green
              check icon.</td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d35338e94 ">
              <div style="text-align:left;">
                <img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/security_pe_stats_off_but_available.png" alt="All data is encrypted with Shield.">
              </div>
              <p style="margin-bottom:0;">Shield Encryption Disabled</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d35338e97 ">The admin hasn’t enabled encryption for the feature. Highlighted with a gray
              icon.</td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d35338e94 ">Key Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d35338e97 ">
              <p>Encryption Key State</p>
              <ul>
                <li>Active—The encryption key is in active use for encryption and decryption.</li>

                <li>Activation Pending—Salesforce generated the key, but another activation
                  process hasn’t finished. Some keys, such as those for search indexes, go through
                  a waiting period after creation before they’re fully active.</li>

                <li>Not Active—There’s no active encryption key.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d35338e94 ">
              <div style="text-align:left;">
                <img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/security_pe_stats_yes.png" alt="All data is encrypted with Shield.">
              </div>
              <p style="margin-bottom:0;">All Data Encrypted with Shield</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d35338e97 ">Highlighted with a green check icon when the encryption job is complete.</td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d35338e94 ">
              <div style="text-align:left;">
                <img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/security_pe_stats_yes.png" alt="Encrypting Data with Active Key.">
              </div>
              <p style="margin-bottom:0;">Encrypting Data with Active Key</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d35338e97 ">For Database Encryption, data encryption is ongoing. This status is the final
              stage of Database Encryption after you turn it on.</td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d35338e94 ">
              <div style="text-align:left;">
                <img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/security_pe_stats_partial.png" alt="Icon: Shield encrypting new data only.">
              </div>
              <p style="margin-bottom:0;">Shield Encrypting Only New Data</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d35338e97 ">Highlighted with a green circle icon. With some features, Salesforce first
              encrypts new data and gradually encrypts existing data.</td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d35338e94 ">
              <div style="text-align:left;">
                <img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/security_pe_stats_in_process.png" alt="Icon: Preparing for encryption with an active key.">
              </div>
              <p style="margin-bottom:0;">Preparing for Encryption with Active Key</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d35338e97 ">Highlighted with a blue process icon. Salesforce is preparing Database
              Encryption data for encryption.</td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d35338e94 ">
              <div style="text-align:left;">
                <img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/security_pe_stats_no.png" alt="Icon: retrieving encryption data.">
              </div>
              <p style="margin-bottom:0;">Retrieving Encryption Data</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d35338e97 ">This information is being updated. This stage is temporarily highlighted with a
              red X. Sometimes we need up to 24 hours for complete and accurate information.</td>

          </tr>
        </tbody>
      </table>

## Field-Level Encryption Summary View

The Encryption Summary View lists all your objects that contain encrypted data and statistics about the encrypted data in those objects.

![Total percent of data that’s encrypted, and the percent that’s encrypted with the active tenant secret.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/encryption_statistics_percent.png)

- Object—Lists your standard and custom objects. Data about standard objects is aggregated for all standard objects of a given type. Data about custom objects is listed for each custom object.
- Data Encrypted—The total percentage of data in an object that’s encrypted. In this example, 50% of all data in account objects is encrypted.
- Uses Active Key—The percentage of your encrypted data in that object or object type that’s encrypted with your active key material.
- Sync Needed—Recommends whether to synchronize your data with the background encryption service. This column shows Yes when you add or disable encryption on fields, change a field’s encryption scheme, or rotate key material.

When the numbers in the Data Encrypted and Uses Active Key columns are the same, and the Sync Needed column shows No, all your encrypted data is synchronized. In this example, the case object is synchronized.

Sometimes the Sync Needed column shows Yes when the Data Encrypted and Uses Active Key columns have the same values. This combination of values happens when encryption policy settings or keys change since the last time that you gathered statistics or synchronized your data. This combination also happens when statistics are gathered for newly encrypted data but the object hasn’t been synchronized. In the example above, the Account, Contact, Lead, and Opportunity objects meet one or more of these conditions.

A double dash (--) means that statistics haven’t been gathered for that object or object type yet. In the example, statistics haven’t been gathered for the Opportunity and Attachment objects.

## Database Encryption Statistics

A Database Encryption card shows whether Database Encryption is enabled, whether it uses an active key or not, and the date when the current Database Encryption key was activated.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Manual statistics gathering and sync operations on this page only apply to field-level encryption. Because transactional database tenant secrets encrypt all fields, metadata, and Apex data, checking coverage object by object isn’t necessary.

## Encryption Detail View

The Encryption Detail View shows statistics about the field and historical data stored in each object category, including encrypted field history and feed tracking changes if that’s turned on.

Fields

The Fields tab shows information about field data in each object.

- Field—All encryptable standard and custom fields in the object that contain data
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note
    
    Not all field data is stored in the same field that appears in the UI. For example, some Person Account field data is stored in the corresponding Contact fields. If you have Person Accounts enabled but don’t see encrypted fields under the Account detail view, gather statistics for the Contact object and check there.
    
    Similarly, Chatter data is stored in the Feed Attachment, Feed Comment, Feed Poll Choice, Feed Post, and Feed Revision objects. The Encryption Statistics page lists these objects and all fields that hold encrypted Chatter data in the database. Some fields listed on the Encryption Statistics page aren’t visible in the UI by the same name, but they store all encrypted data that’s visible in the UI. See [Which Standard Fields Can I Encrypt?](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_standard_fields.htm&language=en_US) for a list of the encrypted Chatter fields.
- API Name—The API name for fields that contain data.
- Encrypted Records—The number of encrypted values stored in a field type across all objects of a given type. For example, you select the Account object and see “9” in the Encrypted Records column next to Account Name. That means there are nine encrypted records across all Account Name fields.
- Unencrypted Records—The number of plaintext values stored in a field type.
- Mixed Tenant Secret Status—Indicates whether a mixture of active and archived tenant secrets applies to encrypted data in a field type.
- Mixed Schemes—Indicates whether a mixture of deterministic and probabilistic encryption schemes applies to encrypted data in a field type.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note For encrypted and unencrypted records:

- The records count for a field doesn’t include NULL or BLANK values. A field with NULL or BLANK values can show a different (smaller) records count than the actual number of records.
- The records count for compound fields such as Contact.Name or Contact.Address can show a different (larger) records count than the actual number of records. The count includes the two or more fields that are counted for every record.

History

The History tab shows data about field history and feed tracking changes.

- Field—All encryptable standard and custom fields in the object that contain data.
- API Name—The API name for fields that contain data.
- Encrypted Field History—The number of encrypted field history values for a field type across all objects of a given type. For example, you select the Account object and see “2” in the Encrypted Field History column for Account Name, which means that Account Name has two encrypted field history values.
- Unencrypted Field History—The number of plaintext field history values stored for a field.
- Encrypted Feed Tracking—The number of encrypted feed tracking values stored for a field.
- Unencrypted Feed Tracking—The number of plaintext feed tracking values stored for a field.

## Usage Best Practices

Use these statistics to make informed decisions about your key management tasks.

- Update encryption policies—The encryption statistics detail view shows you which fields in an object contain encrypted data. Use this information to periodically evaluate whether your encryption policies match your organization’s encryption strategy.
- Rotate keys—To encrypt all your data with your active key material, review the encryption summary pane on the left side of the page. If the Uses Active Key value is lower than the Data Encrypted value, some of your data uses archived key material. To synchronize your data, click **Sync** or contact Salesforce Customer Support.
- Synchronize data—Key rotation is an important part of any encryption strategy. When you rotate your key material, apply the active key material to existing data. To synchronize your data with your active key, click **Sync**.
    
    If self-service background encryption is unavailable, review the Uses Active Key and Mixed Tenant Secret Status columns to identify any fields that include data encrypted with an archived key. Make a note of these objects and fields, then contact Salesforce Customer Support to request the background encryption service. Salesforce Customer Support can focus just on those objects and fields that you want to synchronize, keeping the background encryption process as short as possible.

#### See Also

- [Synchronize Your Data Encryption with the Background Encryption Service](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_mass_encryption.htm&release=264.0.0&type=5 "Periodically, you change your encryption policy. Or you rotate your keys. To get the most protection out of your encryption strategy with Shield Platform Encryption, synchronize new and existing encrypted data under your most recent encryption policy and keys. You can do this yourself or ask Salesforce for help.")