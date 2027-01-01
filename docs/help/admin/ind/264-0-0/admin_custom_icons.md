---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 514b6f958aeb2ccfde8c0a3d0d59dda9e7a8305f727814bb25cc74ef7e1256ce
title: Show Data Sources with Custom Icons (Managed Package Feature)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_custom_icons.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_custom_icons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ce363c128d46a065f8dad1bf465b75f387e963c68d0fe5458bded7dee35a82f
description: You can supply your own icons to help users interpret information at a glance.
products:
  - Health
release: "264"
---
# Show Data Sources with Custom Icons (Managed Package Feature)

You can supply your own icons to help users interpret information at a glance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121748e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121748e66 ">To upload new documents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121748e66 ">Create on Documents</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note For images to display with the best results in the timeline, they must be within the recommended file and frame size. The recommended file size is up to 1 MB. Salesforce scales the image to roughly 48 x 48 pixels, so smaller images and images with an aspect ratio of 1:1 (square) provide the best results.

Icons can help frequent users understand information without having to look it up. When you show information from custom objects or fields in the timeline, you can include an icon that lets care coordinators understand the type of event that’s represented. For example, you can make it easier to identify the source of a record in the Care Gaps list by attaching the logo of the originating company.

1. From the Health Cloud - Admin Home page in Salesforce Classic, select the Documents tab, and click **New**.
2. Enter a name for the icon. The name you assign to your icon is case-sensitive.
3. The Document Unique Name is autopopulated. Keep it as is.
4. Select Externally Available Image.
    
    If this is selected, Health Cloud components can display the image.
5. For Folder, select **Health Cloud Assets** from the picklist.
6. Enter a description and keywords to use later as search criteria.
7. Click **Choose File**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note Logo images should be 48x48 pixel PNG files.
8. Save your work.
9. Specify where you want the icon to appear.
    
    For example, suppose you want to make the icon identify a source system for Care Gaps.
    
    1. Switch back to Lightning Experience.
    2. From Setup, in the Quick Find box, enter Custom Metadata Types, and then select **Custom Metadata Types**.
    3. Select **Manage Records** next to Source System Logo Mapping and add a record.
    4. Give it a label and name. For the Source System Name, use the name that is used for Source System in the Care Gap records. For Logo Document Name, use the name that you gave to the Document record.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
        
        Note These names are case-sensitive.
    5. Save your work.