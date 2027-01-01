---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71e7d8e0b28a585b98f9cec0288b671c42d50afa3084bb74f7a8f83a1890c593
title: Create a Product Assortment Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_create_assortment_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_create_assortment_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c396b01cf471cfb33128c75fec5a62d8c2ffddcfb9542f774db3032018b19fb
description: An assortment template is the blueprint to create assortment records. When you create an assortment by using an assortment template, the assortment is available only in the sales organization that the template is assigned to.
products:
  - Consumer Goods
release: "264"
---
# Create a Product Assortment Template

An assortment template is the blueprint to create assortment records. When you create an assortment by using an assortment template, the assortment is available only in the sales organization that the template is assigned to.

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

1. From the App Launcher, find and select **Product Assortment**
2. Click **New**.
3. Select **Planning Assortment List**.
4. Enter the name and description for the template.
5. Select the product level.
    
    To an assortment that’s created by using this template, you can add only the products that belong to the level that you select.
6. Select the sales organization that the template belongs to.
7. To determine the number of customers that you can assign to an assortment created by using this template, select the appropriate option for Customer Multiplicity.
8. Select **Active**.
9. To consider the products of an assortment (created by using this template) when a time-dependent product list is generated, select **Consider for APL Generation**.
10. Save your changes.