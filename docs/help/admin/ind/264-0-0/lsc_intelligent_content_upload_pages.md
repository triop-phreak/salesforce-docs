---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12b084e74b5b2203db5f5cf6e016cf3eab10721fb8357bb7ed86426aacf6e1c9
title: Create Presentations by Uploading Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_intelligent_content_upload_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_upload_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 847d3a9e82008d72d9c37f43160c6b729e7ad95a32e78060fbac534ea8fa72e1
description: Upload source files and create presentations. Each page in the presentation file is stored as a unique presentation page record.
products:
  - Life Sciences
release: "264"
---
# Create Presentations by Uploading Pages

Upload source files and create presentations. Each page in the presentation file is stored as a unique presentation page record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d138108e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d138108e68 ">To upload pages and create presentations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d138108e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Before you can upload a presentation, [create the presentation source files](https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_reference.htm&release=264.0.0&type=5 "Create presentation source files that admins can upload to Life Sciences Customer Engagement and distribute to sales reps. To personalize content for healthcare professionals (HCPs) and healthcare organizations (HCOs), include dynamic content in presentation files. Life Sciences Customer Engagement supports two types of source files for presentations: ZIP files and PDFs."). These file types are supported.

- ZIP files with an HTML file and a JPEG thumbnail for each presentation page
- PDFs

You upload presentations from the Admin Console. For larger files, you can also use the [content management REST API resources](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide/life_sciences_content_management_intro.htm). Presentations must meet these file size limits.

  
| Upload Method | File Type | File Size Limit |
| --- | --- | --- |
| Admin Console | HTML ZIP files | 1 GB |
| Admin Console | PDFs | 500 MB |
| Content Management REST API | HTML ZIP files | 2 GB |
| Content Management REST API | PDFs | 200 pages |

Presentation files that you upload are stored as Salesforce Files. When you manage presentation content, keep storage and file size limits in mind. Review all large files for compliance, performance, and storage impact.

## Upload Presentation Pages

1. From the App Launcher, find and select **Admin Console**.
2. Select **Intelligent Content**, and then select **Presentations**.
3. Click **Upload New Pages**.
4. On the Presentation Files page, select the presentation ZIP files or a single PDF, and then click **Upload Files**.
5. After Salesforce validates the presentation files, click **Next**.
    
    The file type that you upload determines the page order in the presentation. To reorder pages, set up and save the presentation first.

## Configure Presentation Pages

In the Presentation Pages window, add products and messages to each page and configure page settings as needed.

Adding products and messages allows each presentation page to support cross-product content, scientific data, or targeted messaging and guidance that's aligned with specific products. You can:

- Link each page to one or more products
- Link each page to one or more messages
- Assign a specific product message to each page
- Leave pages unassigned

1. To select the messages and products that you want to link to presentation pages, click **Add**.
2. Under Products, search for and select the products to assign to presentation pages, and then select the related product messages.
    
    You can see and select only products with the Brand product type.
3. Save your changes.
4. To update pages with the selected products and messages, select the pages, and then click **Apply Products and Messages**.
5. Update each page’s name.
    
    For uploaded ZIP files, the default name for each page is based on the file name. For PDFs, the default name is based on the sequential number of the page, starting at 1.
6. Select whether the pages are mandatory in the presentation.
7. If custom fields are configured, populate them for each page as needed.
8. Click **Next**.

## Configure Presentation Settings

In the Presentation Settings window, finalize the presentation.

1. Give the presentation a name.
    
    We recommend keeping the name to 40 characters or fewer. Longer names can cause errors when sales reps save visits that include the presentation.
2. To determine when the presentation is available in the content library, select dates for activation and deactivation.
3. To categorize the presentation, create topics.
    
    Sales reps can use these topics to search and filter presentations in the content library.
4. To determine how sales reps and healthcare professionals (HCPs) can interact with content in the presentation player, customize presentation settings.
    1. Select the gesture that opens the presentation player and the side of the screen where it appears.
        
        Select an option that doesn't interfere with the dynamic content in your presentations.
    2. Select the side of the presentation player screen where sales reps can capture feedback from HCPs.
        
        Select a location that doesn't overlap with the presentation content.
    3. Select whether sales reps can double-tap to magnify content, which can enhance engagement and improve interactions during visits.
    4. Enter the name for public content that appears during remote engagements.
        
        The name can be up to 40 characters. Enter a name that helps HCPs understand the content that they’re opening, for example, Legal Disclaimer.
    5. Enter the URL of the public content.
        
        This URL is the direct link that opens the resource for HCPs, such as product or legal information.
    6. Select whether sales reps can email presentations to HCPs.
        
        For sales reps to be able to email a presentation, the presentation’s files must include a PDF version of the presentation.
5. Save your changes.
6. To make the presentation available in the content library, click **Activate**.
    
    Active presentations are available in the content library within the activation and deactivation dates. If you don't set activation and deactivation dates, the presentation is available until you deactivate it.

After you create the presentation, you can open it from the presentation list view to edit its settings and add or reorder pages. You can also upload new pages, distribute the presentation to specific territories, or deactivate it so that it’s no longer available for use.

#### See Also

- [Salesforce Files](https://help.salesforce.com/s/articleView?id=experience.collab_salesforce_files_parent.htm&language=en_US)