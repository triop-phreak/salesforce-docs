---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8310695c83a68c9057133d2899cce4209f54776b6781e8965e61bf50d38472fa
title: Add Assets to a Promotion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_promotion_asset_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_promotion_asset_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4fc2f0f33e8a925ac004ca1283a54f7e9c3c04dac719f0846f51fe8549e8cc9
description: For a promotion to appear in a campaign, it must have an associated asset, such as an uploaded image or a URL that points to an external image.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Add Assets to a Promotion

For a promotion to appear in a campaign, it must have an associated asset, such as an uploaded image or a URL that points to an external image.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45478e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45478e38 ">To add assets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45478e38 ">A role with Catalog Create/Edit permissions</td>

          </tr>
        </tbody>
      </table>

1. In the Catalog section of the main navigation, click **Promotions**.
2. Select a promotion, and click **Edit**.
3. On the Assets tab, click **Add Asset**.
4. To upload an image, in the Manage Asset window, click **Image Upload**, and select a file or drag the image within the dotted lines of the Edit Media area.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note The image must be in .png, .jpg, .jpeg, or .gif format.
5. To reference an external image, click **External Image**. Then, in the **Edit Image URL** field, enter the URL.
6. Assign a content zone or tag to the asset.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note Content zones and tags determine which promotions are eligible to be displayed in a campaign. A promotion can have multiple assets, but you can assign an individual content zone or tag to only one asset. For example, you can assign the promotion’s Homepage|Hero content zone to Asset A or to Asset B, but you can’t assign it to both assets.
7. Save your changes.

#### See Also

- [Create a Promotion](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_promotion_create.htm&release=264.0.0&type=5 "Create a campaign promotion to offer special deals and promote specific products. When creating a promotion, the only required information is the name and the URL of the landing page. For a promotion to return in a campaign, you must have an asset associated with the promotion. Adding eligibility criteria, promotion attributes, and related catalog objects is recommended. A promotion attribute determines which promotions appear in a campaign. Personalization uses related catalog objects to track and measure customer affinities across item types in your catalog.")