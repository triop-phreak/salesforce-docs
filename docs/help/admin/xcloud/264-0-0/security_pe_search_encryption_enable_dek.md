---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 421f76b6b111d4f17cc7817ebb0759b43895bee340d37db54ada7306ad278806
title: Generate a Search Index Data Encryption Key
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_search_encryption_enable_dek.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_search_encryption_enable_dek.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b22d62526576ce32f331387f12a56d56bd8c063540c896c767956b7cd5e37a3
description: In Hyperforce orgs, create the search index encryption data encryption key (DEK) from the Key Management page in Setup. DEKs are secured with Salesforce root keys.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Generate a Search Index Data Encryption Key

In Hyperforce orgs, create the search index encryption data encryption key (DEK) from the Key Management page in Setup. DEKs are secured with Salesforce root keys.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available as an add-on subscription to Hyperforce orgs in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Requires purchasing Salesforce Shield. Available in <strong>Developer</strong> Edition at no charge.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d146806e73">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146806e73 ">To generate, destroy, export, import, upload, and configure
              tenant secrets and customer-supplied key material:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146806e73 ">Manage Encryption Keys</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Using Setup is the only way to manage Search Index DEKs. You can’t manage them using Apex.

1. From Setup, in the Quick Find box, enter Platform Encryption, and then select **Key Management**.
2. Select the Search Index tab. Then click **Generate DEK**.
    
    The new DEK is generated. This DEK is used to encrypt all new data in the search index, which builds dynamically as it captures new search data.
    
    Periodically, more than one iteration of your DEK is needed to encrypt search indexes as they’re built. Automatically generated DEK iterations are identifiable by the Automated Process value listed in the Created By column. These iterations of your DEK share a version number.
    
    When you generate another DEK, all DEKs of the previous version are archived.
    
    ![Key Inventory and Management Setup page, showing Search Index keys](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/pe_search_encryption_seas_ui.png)