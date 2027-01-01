---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df3ef47fcaee107934c17f83931eedaaff685d72bbbc75519a7c8cf418b61573
title: Differences Between Classic Encryption and Shield Platform Encryption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_vs_classic_encryption.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_vs_classic_encryption.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81d2926fee0c02a7f7eee07e2aa1f96676a4134ca94c9e8315c28c24a8bec48e
description: "Shield Platform Encryption offers two paths toward encrypting data: Field-Level Encryption and Database Encryption. Both offer control over key material and encrypt a broader range of data than Classic Encryption. Each Shield Platform Encryption option offers different data coverage, key management options, and support for functionality such as filtering and sorting. Use the comparison table in this article to help you decide which option best meets your encryption requirements."
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Differences Between Classic Encryption and Shield Platform Encryption

Shield Platform Encryption offers two paths toward encrypting data: Field-Level Encryption and Database Encryption. Both offer control over key material and encrypt a broader range of data than Classic Encryption. Each Shield Platform Encryption option offers different data coverage, key management options, and support for functionality such as filtering and sorting. Use the comparison table in this article to help you decide which option best meets your encryption requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Shield Platform Encryption. Read about implementing field-level encryption using Shield Extension in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:45.45454545454545%">
        <col style="width:18.181818181818183%">
        <col style="width:18.181818181818183%">
        <col style="width:18.181818181818183%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d75635e91">Feature</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d75635e94">Classic Encryption </th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d75635e97">Field-Level Encryption</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d75635e100">Database Encryption</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d75635e91 ">Pricing</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e94 ">Included in base user license</td>

          <td data-label="Field-Level Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e97 ">Additional fee applies</td>

          <td data-label="Database Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e100 ">Additional fee applies</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d75635e91 ">Encryption at Rest</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e94 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Field-Level Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e97 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Database Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e100 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d75635e91 ">Native Solution (No Hardware or Software Required)</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e94 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Field-Level Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e97 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Database Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e100 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d75635e91 ">Encryption Algorithm</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e94 ">128-bit Advanced Encryption Standard (AES)</td>

          <td data-label="Field-Level Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e97 ">256-bit Advanced Encryption Standard (AES
            CBC)</td>

          <td data-label="Database Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e100 ">256-bit Advanced Encryption Standard (AES GCM)</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d75635e91 ">HSM-based Key Derivation</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e94 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Field-Level Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e97 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Database Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e100 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d75635e91 ">Manage Encryption Keys Permission</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e94 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Field-Level Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e97 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Database Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e100 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d75635e91 ">Generate Keys</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e94 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Field-Level Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e97 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Database Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e100 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d75635e91 ">Store Encryption Keys Outside of Salesforce</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e94 ">
            <a name="security_pe_vs_classic_encryption__d742e1651"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="security_pe_vs_classic_encryption__d742e1651" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Field-Level Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e97 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Database Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e100 ">
            <a name="security_pe_vs_classic_encryption__d742e1669"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="security_pe_vs_classic_encryption__d742e1669" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d75635e91 ">Export, Import, and Destroy Keys</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e94 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Field-Level Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e97 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Database Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e100 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d75635e91 ">Advanced Key Options</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e94 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Field-Level Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e97 ">BYOK, Cache-only Keys, External Key
            Management</td>

          <td data-label="Database Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e100 ">BYOK</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d75635e91 ">PCI-DSS L1 Compliance</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e94 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Field-Level Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e97 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Database Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e100 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d75635e91 ">Masking</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e94 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Field-Level Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e97 ">
            <a href="https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_pe_masking.htm" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>No
              (Why Isn’t my Encrypted Data Masked?)</a>
          </td>

          <td data-label="Database Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e100 ">
            <a href="https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_pe_masking.htm" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>No
              (Why Isn’t my Encrypted Data Masked?)</a>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d75635e91 ">Mask Types and Characters</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e94 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Field-Level Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e97 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Database Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e100 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d75635e91 ">View Encrypted Data Permission Required to Read Encrypted Field
            Values</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e94 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Field-Level Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e97 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Database Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e100 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d75635e91 ">Encrypted Standard Fields</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e94 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Field-Level Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e97 ">
            <p>
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_pe_standard_fields.htm" target="_blank">Limited (What Standard Fields Can You
                Encrypt?)</a>
            </p>
          </td>

          <td data-label="Database Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e100 ">
            <p>
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </p>
            <p style="margin-bottom:0;">All standard fields</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d75635e91 ">Encrypted Attachments, Files, and Content</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e94 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Field-Level Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e97 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Database Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e100 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d75635e91 ">Encrypted Custom Fields</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e94 ">Dedicated custom field type, limited to 175
            characters</td>

          <td data-label="Field-Level Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e97 ">
            <p>
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_pe_custom_fields.htm" target="_blank">Limited (What Custom Fields Can You
                Encrypt?)</a>
            </p>
          </td>

          <td data-label="Database Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e100 ">
            <p>
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </p>
            <p style="margin-bottom:0;">All custom fields</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d75635e91 ">Encrypt Existing Fields for Supported Custom Field Types</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e94 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Field-Level Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e97 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Database Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e100 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d75635e91 ">Encrypt Custom Metadata and Apex</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e94 ">
            <a name="security_pe_vs_classic_encryption__d742e2016"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="security_pe_vs_classic_encryption__d742e2016" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Field-Level Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e97 ">
            <a name="security_pe_vs_classic_encryption__d742e2025"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="security_pe_vs_classic_encryption__d742e2025" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Database Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e100 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d75635e91 ">Search, Filters, and Queries</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e94 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Field-Level Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e97 ">
            <p>
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </p>
            <p style="margin-bottom:0;">UI, partial search, lookups, and certain SOSL queries on fields
              encrypted with the deterministic encryption scheme</p>
          </td>

          <td data-label="Database Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e100 ">
            <p>
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </p>
            <p style="margin-bottom:0;">All SOSL and SOQL queries except on fields also encrypted with
              field-level encryption</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d75635e91 ">Sorting</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e94 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Field-Level Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e97 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Database Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e100 ">
            <p>
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </p>
            <p style="margin-bottom:0;">Except on fields also encrypted with field-level
              encryption</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d75635e91 ">Encrypt the Entire Database Including Standard and Custom Fields,
            Metadata, and Apex</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e94 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Field-Level Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e97 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Database Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e100 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d75635e91 ">API Access</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e94 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Field-Level Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e97 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Database Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e100 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d75635e91 ">Available in Workflow Rules and Workflow Field Updates</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e94 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Field-Level Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e97 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Database Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e100 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d75635e91 ">Available in Approval Process Entry Criteria and Approval Step
            Criteria</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e94 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Field-Level Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e97 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Database Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d75635e100 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
      </tbody>
    </table>