---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6dbe595bc7785ff8ffd7d1283814bdcb95a329b452cbc4e9a98d27d34aecf05
title: How Key Material Is Stored
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_how_key_material_is_stored.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_how_key_material_is_stored.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4cd746a5b60479efab83f91ed22ed0a85ba8c73effad1a4979c280de28d1a11f
description: The critical components of the Security Platform Encryption architecture—the KDF secrets, KDF salt, wrapping keys, and DEKs—are secured using a tiered structure that incorporates wrapped keys, signing, and key derivation.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# How Key Material Is Stored

The critical components of the Security Platform Encryption architecture—the KDF secrets, KDF salt, wrapping keys, and DEKs—are secured using a tiered structure that incorporates wrapped keys, signing, and key derivation.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

These artifacts, essential participants in the architecture, are stored:

- Securely on disk in the Salesforce Key Management Server (KMS)
- On the Salesforce application server
- In your database as wrapped units (such as a public key)
- In the Data Encryption Key (DEK) cache

Also, these artifacts can be derived as needed from other wrapped artifacts.

The Salesforce encryption key management process ensures that at no time is any security artifact stored unprotected. We use various methods to protect each type of security artifact.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:31.948881789137378%">
        <col style="width:68.05111821086261%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35779e106">Method</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35779e109">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d35779e106 ">Application Servers</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35779e109 ">Servers in production environments that run Salesforce. When a customer attempts
            to read or write encrypted data or generate a tenant secret, the application server
            communicates with a regional KMS to process the request.</td>

        </tr>
        <tr class="">
          <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d35779e106 ">External Key Management Service</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35779e109 ">Service that you use when fully managing your own data encryption keys by using
            the External Key Management Service or the Cache-Only Key Service.</td>

        </tr>
        <tr class="">
          <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d35779e106 ">Primary HSM (nShield® Connect HSM model XC)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35779e109 ">
            <p>A FIPS 140-2 Level 3 hardware-compliant network appliance that generates
              per-release secrets and secret-wrapping keys and signs the public keys of regional
              HSMs. The primary HSM is located in the primary KMS. Access to the HSM is controlled
              through a High Assurance Virtual Ceremony (HAVC). </p>
            <p style="margin-bottom:0;">The primary HSM public signing
              key is used to sign and verify each regional HSM’s public encryption key. At the
              start of each release, the primary and regional HSM public encryption keys are used
              to separately encrypt a per-release primary key wrapping key, which is used to
              encrypt the remainder of the per-release secrets used to derive data encryption
              keys.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d35779e106 ">Salesforce Search Index</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35779e109 ">Servers in production environments that manage Salesforce searches. When a user
            attempts to query encrypted data, the search index processes the request.</td>

        </tr>
        <tr class="">
          <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d35779e106 ">Shield KMS Server</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35779e109 ">Shield Platform Encryption uses a single primary KMS and multiple regional KMSs.
            The primary KMS is the first KMS to receive the per-release secrets. It makes those
            secrets available to regional KMSs, and it services key material requests like any
            regional KMS server.</td>

        </tr>
      </tbody>
    </table>