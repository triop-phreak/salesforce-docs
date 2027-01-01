---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd9f846cc15017568ed0edf19344b4f75d2a9dab7f9fff647a238403783cae2e
title: Upload Images in Salesforce for Server-Side Omnistudio Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_serverside_dynamic_images_two.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_serverside_dynamic_images_two.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 076c668014d7bc6df42051642f85ff6fd5a10462ef064e78322c3dad965fd988
description: Store images in the Rich Text field, Files, and Notes and Attachments of an object. You can save images in any location; however, for all images to render in the same generated document, make sure you store them in a single repository.
products:
  - Omnistudio Doc Gen
release: "264"
---
# Upload Images in Salesforce for Server-Side Omnistudio Document Generation

Store images in the Rich Text field, Files, and Notes and Attachments of an object. You can save images in any location; however, for all images to render in the same generated document, make sure you store them in a single repository.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21520e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21520e77 ">To upload images:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21520e77 ">DocGen User</td>

          </tr>
        </tbody>
      </table>

1. \[Option 1\] Upload an image to Files.
    
    When images are uploaded to Files, they remain private and are visible only to the uploader until they're shared. Only the file owners and users with the View All Data permission can access private files. The Owned by Me filter helps show the owned files. See [Upload and File Sharing Overview](https://help.salesforce.com/s/articleview?id=experience.collab_files_uploading.htm&type=5).
    
    1. From the App Launcher, find and select **Files**.
    2. From Owned by Me, click **Upload Files**.
    3. Choose an image, and click **Open**.
    4. When the file gets uploaded, click **Done**.
    5. To grant access to the images to all users, add the image to the Docgen Document Template Library.
        
        Files uploaded to a library inherit the sharing settings of that library.
    6. Click **Libraries**, select **Docgen Document Template Library**, and then click **Add Files**.
    7. Select the image that you uploaded to Files, and then click **Add**.
    8. Open the Docgen Document Template Library, and click **Manage Members**.
    9. From the Add Members dropdown, select **People**.
    10. Enter Platform Integration User in the search and set the access level to Viewer.
    11. Click **Add**.
2. \[Option 2\] Upload an image to the Notes & Attachments section of a contract.
    1. In the Notes & Attachments section of a contract, click **Upload Files**.
    2. Click **Choose File**, and select the image that you want to add.
    3. When the file gets uploaded, click **Done**.
3. \[Option 3\] Upload an image to a rich text field.
    1. In the rich text field of a contract record, click **Edit**.
    2. Click **Image**, and select the image.
    3. Click **Open**.
    4. Save your changes.
4. \[Option 4\] Paste an image to a rich text field.
    
    If you need to use rich text with images, use the RTB\_token instead of the IMG\_token.
    
    1. Copy the image.
    2. In the rich text field of a contract, click **Edit**.
    3. Paste the image into the field.
    4. Save your changes.