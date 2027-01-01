---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d0ad87e72e99229dbc1f19281f45c077738c681d3aa1ce707305e445018d84f
title: Generate a Tenant Secret with Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_ui_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ui_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d96889c508791b1703d79124a1bc42dd3dcc4654b53e2dfde9c70910eaadc64
description: For new customers and admins setting up field-level encryption, generate your first probabilistic and deterministic tenant secrets from the Encryption Settings page. You can also generate any tenant secret from the Key Management page.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Generate a Tenant Secret with Salesforce

For new customers and admins setting up field-level encryption, generate your first probabilistic and deterministic tenant secrets from the Encryption Settings page. You can also generate any tenant secret from the Key Management page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56877e83">User
                Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56877e83 ">To generate, destroy, export, import, upload, and configure
                tenant secrets and customer-supplied key material:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56877e83 ">Manage Encryption Keys</td>

            </tr>
          </tbody>
        </table>

## Generate an Initial Probabilistic or Deterministic Tenant Secret

If you’re just getting started with Shield Platform Encryption, you can accomplish a number of your setup tasks on the Encryption Settings page in Setup. Start by turning on settings that generate your first tenant secrets for you. You can then turn on other settings that apply those keys to data, or go to the Encrypt Fields page to apply those tenant secrets to individual fields.

When you turn on settings that generate your first probabilistic and deterministic tenant secret, other settings on the Encryption Settings page become available to you.

1. From Setup, in the Quick Find box, enter Platform Encryption, and then select **Encryption Settings**.
2. Turn on one or both of the settings that create an initial tenant secret for you.
    
    - Turn on **Generate Initial Probabilistic Tenant Secret**. Use the resulting Fields and Files (Probabilistic) tenant secret to encrypt most fields, files, and attachments. This tenant secret must be present before you can generate a deterministic tenant secret.
    - Turn on **Generate Initial Deterministic Tenant Secret**. Use this option to apply the Fields (Deterministic) encryption scheme to fields. This scheme is useful if you want to encrypt fields individually while retaining the ability to sort, filter, and query the contents of those fields.
    
    Salesforce generates a tenant secret for you. Settings that require an active tenant secret become available on the Encryption Settings page.

With an active tenant secret, you can immediately encrypt custom fields in managed packages or field history and feed tracking values on the Encryption Settings page. You can also go directly to the Encrypt Standard Fields page where you apply tenant secrets to individual fields. See your tenant secrets in the Key Management Table on the Key Management page in Setup.

## Create All Tenant Secret Types

New and existing customers can generate tenant secrets of every type on the Key Management page in Setup. This page includes tenant secrets for FLE, the transactional database, the event bus, and search index tenant secrets (for orgs not yet migrated to the new search index framework).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This information is about Shield Platform Encryption and not Classic Encryption.

1. From Setup, in the Quick Find box, enter Platform Encryption, and then select **Key Management**.
2. In the Key Management Table, select a key type.
3. Click **Generate Tenant Secret**.
    
    How often you can generate a tenant secret depends on the tenant secret type. You can generate tenant secrets for the Fields and Files (Probabilistic) type once every 24 hours in production orgs, and once every 4 hours in Sandbox orgs. You can generate tenant secrets for the Search Index type once every 7 days.
    
    You can have up to 50 active and archived tenant secrets of each type. For example, you can have 1 active and 49 archived Fields and Files (Probabilistic) tenant secrets, and the same number of Analytics tenant secrets. This limit includes Salesforce-generated and customer-supplied key material.
    
    If you run into this limit, destroy an existing key before reactivating, rearchiving, or creating a callout to another one. Before destroying a key, synchronize the data that it encrypts with an active key.

#### See Also

- [API Guide: TenantSecret](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_objects_tenantsecret.htm)