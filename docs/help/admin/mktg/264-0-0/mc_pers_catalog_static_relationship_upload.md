---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b649f172759134893d3db8b170adcaacdd55c13eee734ea95b419b5910880a4e
title: Upload Static Relationships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_catalog_static_relationship_upload.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_catalog_static_relationship_upload.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf29b064fa683505d7ccc78dc89dd9b95c45c50760140922dd3db471409c2fa4
description: After you define static relationships for your catalog, you can upload a CSV file to associate products with each other. You can then use static relationships in an Einstein Recipe so that Personalization can recommend associated products to your customers.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Upload Static Relationships

After you define static relationships for your catalog, you can upload a CSV file to associate products with each other. You can then use static relationships in an Einstein Recipe so that Personalization can recommend associated products to your customers.

### Required Editions

Before you can upload static relationships to associate (or disassociate) products with each other, you must define the static relationships for your catalog.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79626e41">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79626e41 ">To upload static relationships:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79626e41 ">A role with Catalog Create/Edit permissions</td>

          </tr>
        </tbody>
      </table>

1. Create a CSV file by entering “items” into cell A1 and, starting at cell A2, the product IDs for each product that you want as an anchor product.
2. Enter "linkedItems" in cell B1, then enter the product IDs (separated by commas) in the column B cells you want to associate with each product in column A.
    
    ![Upload a static relationship](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/mc_personalization/images/mc_pers_catalog_static_relationship_upload.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note The product association isn’t bidirectional. For example, if product A is the anchor product and you associate product B with it, only product B returns for product A. For product A to also return for product B, you must also associate product A with product B when product B is the anchor product.
3. Save the file.
4. In the **Catalog** section of the main navigation, select **Catalog** | **Products**.
5. Click **Upload Relationships** in the upper right corner.
6. In the **Upload New Product Relationship** dialog, select the static relationship you want to use for your file.
7. If you’re removing a static relationship for the list of products, select **Remove relationships from items**.
8. Click **Upload Relationships**.
9. Click **Select files** to locate and select your CSV file, or drag the file within the dotted lines of the dialog.