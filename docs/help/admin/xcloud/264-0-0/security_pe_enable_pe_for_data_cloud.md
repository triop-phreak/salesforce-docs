---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 765c29d076ca77599b4d31c084fb7191c986f6716dbdb4fced82d0a3565880fa
title: Encrypt Data 360 with Customer-Managed Root Keys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_enable_pe_for_data_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_enable_pe_for_data_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 325c066e594364234637aa12c29fd2a0ed0ff6a4a9da8db74bbf70ab4ea2517c
description: By default, Salesforce encrypts all Data 360 data at rest with a Salesforce-managed data encryption key (DEK). With Platform Encryption for Data 360, you can generate and control a Data 360 root key in Salesforce. Your Data 360 root keys are specific to your org and secure the DEKs that encrypt and decrypt your data. In this way, you control the chain of keys that encrypt your data. If you want to generate or manage keys outside of Salesforce, you can also use Bring Your Own Key (BYOK) or Shield External Key Management (EKM).
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Encrypt Data 360 with Customer-Managed Root Keys

By default, Salesforce encrypts all Data 360 data at rest with a Salesforce-managed data encryption key (DEK). With Platform Encryption for Data 360, you can generate and control a Data 360 root key in Salesforce. Your Data 360 root keys are specific to your org and secure the DEKs that encrypt and decrypt your data. In this way, you control the chain of keys that encrypt your data. If you want to generate or manage keys outside of Salesforce, you can also use Bring Your Own Key (BYOK) or Shield External Key Management (EKM).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption, and the External Key Management Service. Data 360 customers must also have the Platform Encryption for Consumption license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52114e71">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52114e71 ">To generate, destroy, export, import, upload, and configure key
              material:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52114e71 ">Manage Encryption Keys</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52114e71 ">To view and edit Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52114e71 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

You can generate root keys that encrypt Data 360 data in both production and sandbox environments.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important Data 360 doesn’t encrypt external DLOs because they’re outside of Data 360.

1. From Setup, in the Quick Find box, enter Encryption Settings, and then select **Encryption Settings**.
2. Turn on **Manage Data 360 Keys**.
    
    Salesforce generates a root key for you. When it’s ready, you can see it on the Key Management page under the Data 360 tab. A root key-controlled DEK immediately starts encrypting new data in Data 360, including Data 360 search indexes.
    
    Salesforce automatically starts applying your root key to all previously-ingested data in Data 360. This sync process can take some time if you have a large amount of data. Monitor the encryption sync process on the Encryption Statistics page in Setup.
3. You can optionally edit the description on your root for easier key identification and auditing. To edit the description:
    1. From Setup, in the Quick Find box, enter Encryption Settings, and then select **Key Management**.
    2. In the Root Key Inventory section under the Data 360 tab, click **Details**.
    3. Click **Edit Description**.
    4. Add a unique description, and then save your work.
4. After your Salesforce root key finishes syncing to your Data 360 data, you can upload a root key or set up a connection to an external key store. See [Connect Salesforce to AWS KMS and Create a Data Encryption Key](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_create_a_dek.htm&release=264.0.0&type=5 "When you configure your connection between Salesforce and AWS, you provide information about the AWS KMS key that you want Salesforce to use (key identifier, region, and description). You then generate a JSON structure and add that structure to your key policy in the AWS console for your key.") and [Bring Your Own Key (BYOK)](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_setup.htm&release=264.0.0&type=5 "When you supply your own key material, you take direct control over encryption keys in a way that helps you address compliance and regulatory requirements. You retain all the benefits built into Salesforce Shield Platform Encryption. You can upload your own customer-supplied keys for most data stores that Shield Platform Encryption supports. Depending on the feature, BYOK supports tenant secrets, data encryption keys (DEKs), and root keys.")

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Root keys don’t control the DEKs used to encrypt unstructured data flows in Data 360.

For Sub-Second Real-Time customers who require external key material encryption in Data 360, Salesforce uses tenant level isolation for storing encrypted keys for unified profiles. This isolation ensures that each tenant's data is encrypted with its own keys.

#### See Also

- [Learn About Encrypting Data 360](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_data_cloud_encrypt_about.htm&release=264.0.0&type=5 "By default, Salesforce encrypts Data 360 data at rest with a Salesforce-managed data encryption key (DEK). With Shield Platform Encryption, you generate and manage a tenant-specific root key that controls your DEK. In this way, you retain control and visibility over the keys that secure your data. Shield Platform Encryption for Data 360 also supports Marketing Cloud Next and Tableau Next wherever they use Data 360.")
- [Rotate Your Encryption Key Material](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_rotate_keys.htm&release=264.0.0&type=5 "You control the lifecycle of your data encryption keys by controlling the lifecycle of your key material. Salesforce recommends that you regularly generate or upload new Shield Platform Encryption key material. When you rotate key material, you replace it with either Salesforce-generated key material or key material that you supply.")
- [External Key Management](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ekm_overview.htm&release=264.0.0&type=5 "Shield External Key Management (EKM) connects your Salesforce implementation to your key material in an external key management service (KMS). Shield Platform Encryption then uses that key material to encrypt and decrypt your Salesforce data. EKM fetches your keys on demand from the external KMS over a secure channel.")
- [Platform Encryption for Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_platform_encryption_for_data_cloud.htm&type=5&language=en_US)