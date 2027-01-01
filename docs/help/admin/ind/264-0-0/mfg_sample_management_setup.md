---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5b54da336e2310c160a61c119cb8302143db66f141f14b70b1880b3b52d44a7
title: Set Up Sample Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sample_management_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sample_management_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd56ad46b216b5527b59a4881a6c472bb90357303afaf61ba699d240de78c73e
description: To get started with Sample Management, admin needs to enable the feature, ensure users have the necessary access, and create products that are classified as samples. Use Salesforce Go for a streamlined setup experience. This guided flow walks you through the entire process, including enabling the feature and managing the required licenses and permission sets in one place.
products:
  - Manufacturing
release: "264"
---
# Set Up Sample Management

To get started with Sample Management, admin needs to enable the feature, ensure users have the necessary access, and create products that are classified as samples. Use Salesforce Go for a streamlined setup experience. This guided flow walks you through the entire process, including enabling the feature and managing the required licenses and permission sets in one place.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note If you prefer to configure the feature yourself, navigate to Setup, use the Quick Find box to locate **Sample Management**, and turn it **On**. Licenses and permission sets require manual assignment when using this method.

- **[Set Up Sample Management By Using Salesforce Go](https://help.salesforce.com/s/articleView?id=ind.mfg_sample_management_setup_using_salesforce_go.htm&release=264.0.0&type=5)**  
    Set up Sample Management quickly with the guided setup flow in Salesforce Go.
- **[Create Sample Products](https://help.salesforce.com/s/articleView?id=ind.mfg_sample_management_create_sample_products.htm&release=264.0.0&type=5)**  
    Create products that are classified as samples in your catalog. Only these products will be available for selection in the Sample Request flow. This ensures that only sample products are available for sample distribution and prevents users from accidentally shipping bulk commercial products as free samples.
- **[Field Customization for Sample Management](https://help.salesforce.com/s/articleView?id=ind.mfg_sample_management_field_customizations.htm&release=264.0.0&type=5)**  
    To align with specific business processes, admin can define custom picklist values for some of the Sample Management fields.