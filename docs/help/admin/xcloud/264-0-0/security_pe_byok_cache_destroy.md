---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7bb0680ef482b839616a0e0fb471988b08f893fb6dc6fdd5db82933b5a71edaf
title: Destroy a Cache-Only Key
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_byok_cache_destroy.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_cache_destroy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73a718f11781bd6a855215250a828f5e0798e749c88f73a1a056508ccd4a929e
description: "When you destroy a cache-only key, you’re destroying two things: the key in the cache and the callout connection to the key service."
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Destroy a Cache-Only Key

When you destroy a cache-only key, you’re destroying two things: the key in the cache and the callout connection to the key service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption, and the External Key Management Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d159932e73">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159932e73 ">To generate, destroy, export, import, upload, and configure
              tenant secrets and customer-supplied key material:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159932e73 ">Manage Encryption Keys</td>

          </tr>
        </tbody>
      </table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_warning.png)

Warning You are solely responsible for making sure that your data and key material are backed up and stored in a safe place. Also, due to rotation, over time you will accumulate a number of keys. You should back them up into source control, and keep an up-to-date registry of your keys outside of Salesforce. Salesforce can’t help you with deleted, destroyed, or misplaced tenant secrets and keys. Even if you destroy a key in your Salesforce org, we strongly encourage you to preserve your backup copy in source control.

1. From Setup, in the Quick Find box, enter Platform Encryption, and then select **Key Management**.
2. In the Key Management Table, select a key type.
3. Find your key in the table and click **Destroy**.
    
    Your key material’s status is changed to Destroyed, and callouts to this key stop. Data encrypted with this key material is masked with “?????” in the app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Your cache-only key is unique to your org and to the specific data to which it applies. When you destroy a cache-only key, related data isn’t accessible unless you reactivate it and make sure that Salesforce can fetch it.