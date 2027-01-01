---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 070752c53a1a1a7f2d9da29584deee2f939ddc190a9b433a3ce335dda998c5e4
title: Map Image Name to Custom Image Field for Server-Side Omnistudio Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_serverside_dynamic_images_four.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_serverside_dynamic_images_four.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2967e4773a9e69b6513cc617ae1a62c6838d41ecee5946b0b528c0f3226fdadf
description: After you upload an image to the org and create a custom field on the object, map the image name to the custom field. Use Omnistudio Data Mapper to render the image in the generated document.
products:
  - Omnistudio Doc Gen
release: "264"
---
# Map Image Name to Custom Image Field for Server-Side Omnistudio Document Generation

After you upload an image to the org and create a custom field on the object, map the image name to the custom field. Use Omnistudio Data Mapper to render the image in the generated document.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12096e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12096e77 ">To map the image name to a custom image field:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12096e77 ">DocGen Designer</td>

          </tr>
        </tbody>
      </table>

1. Open your object that has your custom image field, and go to the **Details** tab.
2. Enter the image name in the custom image field.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)
    
    Note
    
    The image name is case-sensitive. Make sure that you use the exact name of the image file in the custom image field so that the Data Mapper Extract is able to pull the image. For example, in the IMG Document Generation field, enter Document Generation Image.