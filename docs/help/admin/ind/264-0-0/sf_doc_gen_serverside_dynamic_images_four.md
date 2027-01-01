---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cecd7dde6d9880f0c6b596f1b00cb4752532929834a0045fff4c7e2a8f52330f
title: Map Image Name to Custom Image Field for Server-Side Salesforce Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_doc_gen_serverside_dynamic_images_four.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_doc_gen_serverside_dynamic_images_four.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 565759b5ea9499c146edf97abd855cecf881c34bcf1c78107d594baa84ba156e
description: After you upload an image to the org and create a custom field on the object, map the image name to the custom field. Use Omnistudio Data Mapper to render the image in the generated document.
products:
  - Salesforce Doc Gen
release: "264"
---
# Map Image Name to Custom Image Field for Server-Side Salesforce Document Generation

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10684e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10684e76 ">To map the image name to a custom image field:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10684e76 ">DocGen Designer</td>

          </tr>
        </tbody>
      </table>

1. Open your object that has your custom image field, and go to the **Details** tab.
2. Enter the image name in the custom image field.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/images/icon_note.png)
    
    Note
    
    The image name is case-sensitive. Make sure that you use the exact name of the image file in the custom image field so that the Data Mapper Extract is able to pull the image. For example, in the IMG Document Generation field, enter Document Generation Image.