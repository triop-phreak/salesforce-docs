---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f66f7363f68454ac383ce2dc8cd398292dd720e3f93a2b7c413ed75f2465a24
title: What Gets Encrypted?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_what.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_what.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42210524d2d66930854e05896e5f0086ac49b7c49fdf7545367a02c178bf0c5b
description: You can encrypt a variety of fields, files, and data with Shield Platform Encryption. Salesforce uses metadata to keep information in these files and fields secure while preserving the ability to perform common business tasks.
products:
  - Security
  - Cross Cloud
release: "264"
---
# What Gets Encrypted?

You can encrypt a variety of fields, files, and data with Shield Platform Encryption. Salesforce uses metadata to keep information in these files and fields secure while preserving the ability to perform common business tasks.

This table compares the features of Classic Encryption, application tier encryption, and data tier encryption:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:45.45454545454545%">
        <col style="width:18.181818181818183%">
        <col style="width:18.181818181818183%">
        <col style="width:18.181818181818183%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d1491e43">Item</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d1491e46">Classic Encryption </th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d1491e49">Application Tier Encryption</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d1491e52">Data tier Encryption</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d1491e43 ">Pricing</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e46 ">Included in base user license</td>

          <td data-label="Application Tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e49 ">Additional fee applies</td>

          <td data-label="Data tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e52 ">Additional fee applies</td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d1491e43 ">Encryption at Rest</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e46 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Application Tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e49 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Data tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e52 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d1491e43 ">Native Solution (No Hardware or Software Required)</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e46 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Application Tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e49 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Data tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e52 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d1491e43 ">Encryption Algorithm</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e46 ">128-bit Advanced Encryption Standard (AES)</td>

          <td data-label="Application Tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e49 ">256-bit Advanced Encryption Standard (AES CBC)</td>

          <td data-label="Data tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e52 ">256-bit Advanced Encryption Standard (AES GCM)</td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d1491e43 ">HSM-based Key Derivation</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e46 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Application Tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e49 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Data tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e52 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d1491e43 ">Manage Encryption Keys Permission</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e46 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Application Tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e49 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Data tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e52 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d1491e43 ">Generate Keys</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e46 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Application Tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e49 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Data tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e52 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d1491e43 ">Store Encryption Keys Outside of Salesforce</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e46 ">
            <a name="security_shield_pe_what__d43e1281"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="security_shield_pe_what__d43e1281" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Application Tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e49 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Data tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e52 ">
            <a name="security_shield_pe_what__d43e1299"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="security_shield_pe_what__d43e1299" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d1491e43 ">Export, Import, and Destroy Keys</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e46 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Application Tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e49 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Data tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e52 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d1491e43 ">Advanced Key Options</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e46 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Application Tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e49 ">BYOK, Cache-only Keys, External Key Management</td>

          <td data-label="Data tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e52 ">BYOK</td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d1491e43 ">PCI-DSS L1 Compliance</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e46 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Application Tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e49 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Data tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e52 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d1491e43 ">Masking</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e46 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Application Tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e49 ">
            <a href="https://help.salesforce.com/s/articleView?id=xcloud.security_pe_masking.htm&amp;language=en_US" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>No (Why Isn’t my Encrypted Data Masked?)</a>
          </td>

          <td data-label="Data tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e52 ">
            <a href="https://help.salesforce.com/s/articleView?id=xcloud.security_pe_masking.htm&amp;language=en_US" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>No (Why Isn’t my Encrypted Data Masked?)</a>
          </td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d1491e43 ">Mask Types and Characters</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e46 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Application Tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e49 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Data tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e52 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d1491e43 ">View Encrypted Data Permission Required to Read Encrypted Field Values</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e46 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Application Tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e49 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Data tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e52 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d1491e43 ">Encrypted Standard Fields</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e46 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Application Tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e49 ">
            <p>
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.security_pe_standard_fields.htm&amp;language=en_US" target="_blank">Limited (What Standard Fields Can You
                Encrypt?)</a>
            </p>
          </td>

          <td data-label="Data tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e52 ">
            <p>
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </p>
            <p style="margin-bottom:0;">All standard fields</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d1491e43 ">Encrypted Attachments, Files, and Content</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e46 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Application Tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e49 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Data tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e52 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d1491e43 ">Encrypted Custom Fields</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e46 ">Dedicated custom field type, limited to 175 characters</td>

          <td data-label="Application Tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e49 ">
            <p>
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.security_pe_custom_fields.htm&amp;language=en_US" target="_blank">Limited (What Custom Fields Can You
                Encrypt?)</a>
            </p>
          </td>

          <td data-label="Data tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e52 ">
            <p>
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </p>
            <p style="margin-bottom:0;">All custom fields</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d1491e43 ">Encrypt Existing Fields for Supported Custom Field Types</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e46 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Application Tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e49 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Data tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e52 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d1491e43 ">Encrypt Custom Metadata and Apex</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e46 ">
            <a name="security_shield_pe_what__d43e1650"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="security_shield_pe_what__d43e1650" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Application Tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e49 ">
            <a name="security_shield_pe_what__d43e1659"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="security_shield_pe_what__d43e1659" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Data tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e52 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d1491e43 ">Search, Filters, and Queries</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e46 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Application Tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e49 ">
            <p>
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </p>
            <p style="margin-bottom:0;">UI, partial search, lookups, and certain SOSL queries on fields encrypted with
              the deterministic encryption scheme</p>
          </td>

          <td data-label="Data tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e52 ">
            <p>
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </p>
            <p style="margin-bottom:0;">All SOSL and SOQL queries except on fields also encrypted with field-level
              encryption</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d1491e43 ">Sorting</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e46 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Application Tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e49 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Data tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e52 ">
            <p>
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </p>
            <p style="margin-bottom:0;">Except on fields also encrypted with field-level encryption</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d1491e43 ">Encrypt the Entire Database Including Standard and Custom Fields, Metadata, and
            Apex</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e46 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Application Tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e49 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Data tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e52 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d1491e43 ">API Access</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e46 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Application Tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e49 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Data tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e52 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d1491e43 ">Available in Workflow Rules and Workflow Field Updates</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e46 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Application Tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e49 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Data tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e52 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d1491e43 ">Available in Approval Process Entry Criteria and Approval Step Criteria</td>

          <td data-label="Classic Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e46 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/crossmark.png" alt="Crossmark"></span>
          </td>

          <td data-label="Application Tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e49 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

          <td data-label="Data tier Encryption" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d1491e52 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security_encryption_architecture-264-0-0-production-enus/d4565c53-30be-4fa3-b706-2ee4988a8157/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
          </td>

        </tr>
      </tbody>
    </table>

- **[What is Encrypted with Database Encryption?](https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_what_de.htm&release=264.0.0&type=5)**  
    Database Encryption encrypts the entire transactional database. All data stored within the database is encrypted to include standard and custom entities, all metadata, all setup configuration data, chatter posts, Einstein data, transaction logs, and storage catalogs.
- **[What is Encrypted with Field-Level Encryption?](https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_what_fle.htm&release=264.0.0&type=5)**  
    In contrast to Classic Encryption, which uses a custom field type in the Salesforce data model, Shield Platform Field-Level Encryption makes more fields, files, and data elements available for encryption with every release.
- **[What is Encrypted with Search Index Encryption?](https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_what_seas.htm&release=264.0.0&type=5)**  
    The Salesforce search engine is built on the open-source enterprise search platform software Apache Solr. The search index, which stores tokens of record data with links back to the original records stored in the database, is housed within Solr.
- **[What is Encrypted with Files and Attachments Encryption?](https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_what_files.htm&release=264.0.0&type=5)**  
    Shield Platform Encyrption encrypt all files and attachments uploaded into Salesforce. The body of each file is ecrypted. If you have enabled Database Encryption, files and attachments smaller than 32K in size are stored directly within the transactional database and are under its encryption protection. Larger files are always stored as encrypted binary objects in a separate content store.
- **[What is Encrypted with Event Change Data Encryption?](https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_what_events.htm&release=264.0.0&type=5)**  
    The event bus may store event and CDC data in temporary files as it flows through integrations and real-time processes. Turning on Event Bus Data encryption ensures that event bus data in these temporary storage locations is fully encrypted.
- **[What is Encrypted with CRM Analytics Encryption?](https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_what_crm_a.htm&release=264.0.0&type=5)**  
    When you enable CRM Analytics Encryption, all new reports, dashboards, and data sets are protected.
- **[What Is Encrypted with Chatter Encryption?](https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_what_chatter.htm&release=264.0.0&type=5)**  
    Chatter Encryption is an application tier encryption that covers data in feed posts and comments, questions and answers, link names, and URLs. It also includes poll choices and questions and content from your custom rich publisher apps.