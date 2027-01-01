---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 742b1cf98bf57af96738b315883c17f50b72f3acc74d348426d2ae91498425aa
title: Host an External Image in Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_create_public_url.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_create_public_url.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99aa7014fd56bdfa0acd010e4f40482297064c5380594e7d99f7c9573266ccf5
description: Upload an image to the Documents tab in Salesforce Classic and retrieve its public URL to populate the Display URL field on a product record. Use this approach when an external image URL is blocked by a proxy or firewall.
products:
  - Life Sciences
release: "264"
---
# Host an External Image in Salesforce

Upload an image to the Documents tab in Salesforce Classic and retrieve its public URL to populate the Display URL field on a product record. Use this approach when an external image URL is blocked by a proxy or firewall.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56023e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56023e66 ">To host an external image in Salesforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56023e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

The Documents tab is available only in Salesforce Classic, so you need to switch before you begin. The Documents tab must be enabled in your org. You need access to a public folder under Documents, or you can create one. The image file must be in a web-compatible format, such as JPEG, PNG, or GIF.

1. From the profile menu, select **Switch to Salesforce Classic**.
2. Click the **Documents** tab. If it's not visible, click ![Add icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_add_stage_operation_icon.png) and select **Documents** from the All Tabs list.
3. Click **New Document**.
4. Enter a document name.
5. Select a publicly accessible folder.
6. Select **Externally Available** to make the URL public.
7. Click **Browse** and select your image file.
8. Save your changes.
    
    You're redirected to the document detail page.
9. On the document detail page, locate the image preview or the document link.
10. Right-click the image and copy the URL.
    
    Your public servlet.ImageServer URL looks like this: `https://<your-org-domain>/servlet/servlet.ImageServer?id=<DocumentId>&oid=<OrgId>&lastMod=<timestamp>`

Add the URL to the **Display URL** field on the product record. See [Set Up Product Images for Store Check](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_setup_product_images.htm&release=264.0.0&type=5 "Product images give field reps a visual reference for identifying items during a store check, especially when they're offline on an iPad. Store Check shows these images from a Base64-encoded custom field on the Product2 object, so the image travels with the record and works without a live connection.").

#### See Also

- [Create and Edit Document Folders](https://help.salesforce.com/s/articleView?id=experience.collab_files_document_folders.htm&language=en_US)