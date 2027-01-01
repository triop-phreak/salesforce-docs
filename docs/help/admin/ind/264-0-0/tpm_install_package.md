---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56df972fe71d190de9aeaaac15b60aa7fb77072a28a1de0fb97baf0db4c5429f
title: Install TPM Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_install_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_install_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e52e258dd1dfc187cc2adce4d8fe3e28914105b1564856ddd1450216ab35d223
description: Install Trade Promotion Management.
products:
  - Consumer Goods
release: "264"
---
# Install TPM Package

Install Trade Promotion Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

Ensure that your system has 40 MB of free space available on Static Resources for installing the package.

1. To install Trade Promotion Management (TPM), go to [https://sf-industries.my.salesforce-sites.com/cgcloud](https://sf-industries.my.salesforce-sites.com/cgcloud), and then download the installation package.
2. Install the package for the profiles that you created.
3. To map profiles to an access level, select **Install for Specific Profiles**.
    
     
    | Profile | Access Level |
    | --- | --- |
    | CGCloud\_User\_Profile\_Standard | CGCloud User Profile Standard |
    | CGCloud\_Standard\_Batch\_User | CGCloud Standard Batch User |