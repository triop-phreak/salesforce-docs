---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72755dd33941db4e7748f0885ee23447bcf1eb5ad2349ffaa40f3246ce23d197
title: Encrypt Sensitive Data and Manage Key Material
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shield_learning_map_encryption.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shield_learning_map_encryption.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0005e8f13700eae2a31fa15351a8561776c50a119157fee67df33ca09f2ac03
description: Learn how to plan and create an encryption policy, and manage encryption keys. Shield Platform Encryption offers varying levels of specificity, ranging from full database encryption to granular field-level encryption. Multiple key management and storage options help you craft a strategy that’s right for you.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Encrypt Sensitive Data and Manage Key Material

Learn how to plan and create an encryption policy, and manage encryption keys. Shield Platform Encryption offers varying levels of specificity, ranging from full database encryption to granular field-level encryption. Multiple key management and storage options help you craft a strategy that’s right for you.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/shield_learning_map_get_started.png" alt="Play icon in a circle"></span><strong>Prepare Your Encryption Strategy</strong>
            </p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.security_pe_concepts.htm&amp;type=5&amp;language=en_US" target="_blank">Understand How Shield Platform Encryption Works</a>
            </p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.security_pe_vs_classic_encryption.htm&amp;release=264.0.0&amp;type=5" title="Shield Platform Encryption offers two paths toward encrypting data: Field-Level Encryption and Database Encryption. Both offer control over key material and encrypt a broader range of data than Classic Encryption. Each Shield Platform Encryption option offers different data coverage, key management options, and support for functionality such as filtering and sorting. Use the comparison table in this article to help you decide which option best meets your encryption requirements.">Differences Between Classic Encryption and Shield Platform
                Encryption</a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.security_pe_best_practices.htm&amp;release=264.0.0&amp;type=5" title="Take the time to identify the most likely threats to your org. This process helps you distinguish data that needs encryption from data that doesn’t, so that you can encrypt only what you need to. Make sure that your tenant secret and keys are backed up, and be careful who you allow to manage your secrets and keys.">Know the Shield Platform Encryption Best Practices </a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.security_pe_probabilistic_deterministic_diffs.htm&amp;release=264.0.0&amp;type=5" title="In Shield Platform Encryption, probabilistic encryption randomizes the ciphertext output each time the same plaintext is encrypted. This enhancing security by making patterns harder to discern but it also prevents filtering or exact-match searches on encrypted data. Conversely, deterministic encryption always produces the same ciphertext for a given plaintext. This allows for filtering, sorting, and equality comparisons on encrypted fields, but with a slight reduction in randomness compared to probabilistic encryption.">Differences Between Probabilistic and Deterministic
                Encryption</a></p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.security_pe_considerations_general.htm&amp;release=264.0.0&amp;type=5" title="These considerations apply to all data that you encrypt by using Shield Platform Encryption.">Review the General Shield Platform Encryption Considerations
              </a></p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/shield_learning_map_build_2.png" alt="Wrench in a circle"></span><strong>Make an Encryption Policy</strong>
            </p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.security_pe_onboard_from_fle_to_dbe.htm&amp;release=264.0.0&amp;type=5" title="If you have been using FLE, and have decided to take advantage of the benefits of Database Encryption, decide whether you still need to use FLE. Database Encryption will cover all standard and custom fields that you can configure with FLE without any issues with filtering and sorting.">Onboard Database Encryption after Enabling Field-Level
                Encryption</a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.security_pe_tle_set_up_database_encryption.htm&amp;release=264.0.0&amp;type=5" title="You can choose to implement the broadest protection of your data by encrypting the entire transactional database. With database encryption, all data in the transactional database is encrypted at the data tier level.">Set Up Database Encryption</a>
            </p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.security_pe_enable_pe_for_data_cloud.htm&amp;release=264.0.0&amp;type=5" title="By default, Salesforce encrypts all Data 360 data at rest with a Salesforce-managed data encryption key (DEK). With Platform Encryption for Data 360, you can generate and control a Data 360 root key in Salesforce. Your Data 360 root keys are specific to your org and secure the DEKs that encrypt and decrypt your data. In this way, you control the chain of keys that encrypt your data. If you want to generate or manage keys outside of Salesforce, you can also use Bring Your Own Key (BYOK) or Shield External Key Management (EKM).">Encrypt Data Cloud with Customer-Managed Root
                Keys</a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ui_setup.htm&amp;type=5&amp;language=en_US" target="_blank">Generate an Initial Tenant
                Secret</a></p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.security_pe_set_up_field_level_encryption.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Field-Level Encryption</a></p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/shield_learning_map_outcome_end_1.png" alt="Box with right arrow in circle"></span><strong>Manage Key Material</strong>
            </p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.security_pe_rotate_keys.htm&amp;type=5&amp;language=en_US" target="_blank">Rotate Encryption Key Material</a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.security_pe_import_export_keys.htm&amp;release=264.0.0&amp;type=5" title="Your Shield Platform Encryption tenant secret is unique to your org and to the specific data to which it applies. Salesforce recommends that you export your tenant secret to ensure continued access to the related data.">Back Up Your Tenant Secrets</a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.security_pe_stats_sync.htm&amp;release=264.0.0&amp;type=5" title="Synchronizing your data with your active key material keeps your encryption policy up to date. You can sync data in standard and custom fields, the Attachment—Content Body field, and for field history and feed tracking changes from the Encryption Statistics and Data Sync page in Setup. To synchronize all other encrypted data, contact Salesforce Customer Support.">Synchronize Data to Your Active Key Material</a></p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.security_pe_work_with_external_key_material.htm&amp;type=5&amp;language=en_US" target="_blank">External Key Management</a></p>
          </td>

        </tr>
      </tbody>
    </table>