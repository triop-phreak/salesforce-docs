---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbde72774ec485f311f4f16512e8a4dfa86defd4a3338e4719d20af14b38dbde
title: Accessing Amazon S3 Content from Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_access_amazon_s3_content_from_salesforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_access_amazon_s3_content_from_salesforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bc5c5e496c76e2fb536c00300efb96de559083743193bb3b3d700998de7319c
description: Link, access, search for, and stream files stored in Amazon S3 directly from Salesforce.
products:
  - Public Sector
release: "264"
---
# Accessing Amazon S3 Content from Salesforce

Link, access, search for, and stream files stored in Amazon S3 directly from Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><strong class="uicontrol">User Permissions</strong></p>
              <p style="margin-bottom:0;"><strong class="uicontrol">Needed</strong></p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">To access files in Amazon S3:</p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Files Connect Cloud</p>
            </td>
          </tr>
        </tbody>
      </table>

## Considerations for Accessing Files in Amazon S3

- You can only preview the following file types:
    - Audio: MP3 and other formats supported by HTML5.
    - Image: JPEG, JPG, JPE, PNG, SVG, and WEBP.
    - Video: MP4, WebM, Ogg, and other formats supported by HTML5.
- To search for a file, you must enter the prefix of the object key. The object key is a combination of the file's path and name (for example, sfdc/case/001/file1.png). Searching for just the file name (file1.png) won't provide results unless the file is already loaded in the user interface.
- You can search for and attach files to a record from mobile devices.
- By default, when you attach a file from Amazon S3 to a Salesforce record, Salesforce creates a reference, not a copy.
    - Deleting a file from Amazon S3 does not delete the corresponding reference in Salesforce.
    - Deleting a file reference from a Salesforce record does not delete the original file in Amazon S3. You can develop a mechanism to keep the file and reference in sync. For example, use [Salesforce platform events](https://help.salesforce.com/s/articleView?id=platform.platform_events.htm&type=5&language=en_US).

## Access Files in Amazon S3 and Link to a Record

You can access files from different locations in Salesforce, such as Files home, Notes & Attachments section in Related list of a record.

## Example: Link a File to a Case Record and Stream it

1. From the App Launcher, find and select **Cases**.
2. Open a case and click **Related**.
3. In the Files section, click **Add Files**.
4. In the Connected Sources section in the left column, select the external data source that you defined for Amazon S3.
5. Navigate through the folders to find the file to be linked.
6. Select the file and click **Add**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
    
    Note You can select up to 10 files at a time.
7. Click the file name to preview it.

## Example: Link Files in Amazon S3 to a Chatter Feed

1. From the App Launcher, find and select **Salesforce Chatter**.
2. Click **Chatter**.
3. While authoring a post, click the paperclip icon below the post to open the Select File window.
4. In the Connected Sources section in the left column, select the external data source that you defined for Amazon S3.
5. Navigate through the folders to find the file to be linked.
6. Select the file and click **Add**.
7. In the body of your post, @mention groups or people that you want to share with.

## Example: Access Amazon S3 Files from Files Home

To access files from Amazon S3 from Files home.

1. From the App Launcher, find and select **Files**.
2. From the external files list in the Connected Sources section in the left column, select the external data source that you defined for Amazon S3.
3. Navigate through the folders to find a file.
4. Click next to the file name, and choose one of the following:
    - **Open** the file to preview or stream it.
    - **Download** the file to your local system.
    - **Share** the file with other users.

#### See Also

- [Access and Share Files Connect External Files](https://help.salesforce.com/s/articleView?id=experience.collab_files_connect_share.htm&language=en_US)
- [Search for Files Connect External Files](https://help.salesforce.com/s/articleView?id=experience.collab_files_connect_search.htm&language=en_US)