---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 626116c01a88096ec1ff5f131acd46ec23857ad65f5fa5764a48eb398fad8475
title: Create and Manage Presentations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_intelligent_content_create_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_create_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb783e94b01d132cbb1baba412a63cd95278eec1e996eed96c026ba06c699b47
description: Use a centralized content management hub to manage presentations throughout their lifecycle. Create presentations by uploading source files, or assemble new presentations from existing pages in your org. Make sure that field users can access relevant content by linking presentations to specific products and messages and distributing presentations to specific territories. To help ensure compliance and consistency, manage version control and activation schedules.
products:
  - Life Sciences
release: "264"
---
# Create and Manage Presentations

Use a centralized content management hub to manage presentations throughout their lifecycle. Create presentations by uploading source files, or assemble new presentations from existing pages in your org. Make sure that field users can access relevant content by linking presentations to specific products and messages and distributing presentations to specific territories. To help ensure compliance and consistency, manage version control and activation schedules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Intelligent Content in the Admin Console

![List of presentations on the Presentations page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_intelligent_content_presentations.png)

You manage presentations under Intelligent Content in the Admin Console. The Presentations page provides a centralized view of all of the presentations in your org. In the list of presentations, you can:

- Filter to find the presentation that you need.
- Remove filters to see all presentations.
- Get details about presentations, such as the presentation’s name, whether it’s active, the products that are linked to it, and when it was last updated.
- See the custom presentations that sales reps created in the content library, and activate or deactivate custom presentations.
- Create presentations.
- Click **Edit** to update the products and messages associated with presentation pages in bulk.
- Click **Upload** to update presentation files and manage content versions.
- Activate presentations to make them available in the content library.
- Deactivate presentations so that users can no longer see them in the content library.
- Remove presentations.

## Create Presentations

You can create presentations in one of two ways.

- Upload PDFs or HTML source files.
- Select and combine existing pages into a new presentation.

## Edit Presentations

Open a presentation from the list and click **Edit**. When you edit an existing presentation, you can:

- Update presentation settings including the status, activation dates, topics, territory alignment, and so on.
- Manage the pages in the presentation by adding, reordering, or removing pages.

You can also update existing presentations by editing the products and messages assigned to each page individually or in bulk. Or, you can upload new versions.

## Control Presentation Availability

To make the presentation available for your field users only within a certain period, select dates for activation and deactivation. Activating the presentation makes it available in the content library only within that range. If you don't set the activation schedule, the presentation is available until you deactivate it. If you no longer need a presentation, you can also remove it from the list.

- **[Create Presentations by Uploading Pages](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_upload_pages.htm&release=264.0.0&type=5)**  
    Upload source files and create presentations. Each page in the presentation file is stored as a unique presentation page record.
- **[Create Presentations from Existing Pages](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_create_from_pages.htm&release=264.0.0&type=5)**  
    Create presentations by selecting and combining from pages from existing presentations. Assembling presentations by reusing pages makes maintaining content easier and makes your presentations more consistent.
- **[Monitor the Presentation API Job Queue](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_job_queue.htm&release=264.0.0&type=5)**  
    Monitor the status of presentations that are uploaded to Life Sciences Cloud for Customer Engagement via the content management REST API.
- **[Distribute Presentations to Territories](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_distribute.htm&release=264.0.0&type=5)**  
    Assign relevant territories to presentations so that only the sales reps for those territories can access them in the content library.
- **[Edit Products and Messages for Individual Pages](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_edit_pages.htm&release=264.0.0&type=5)**  
    Individual pages can be reused across presentations. View page details and file versions. Update the products and messages associated with each page, and select whether the page is mandatory for sales reps to present.
- **[Edit Products and Messages for Pages in Bulk](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_bulk_edit.htm&release=264.0.0&type=5)**  
    Easily update multiple pages in a presentation. Assign new products and messages to all presentation pages, or make several pages mandatory at once.
- **[Reorder Presentation Pages](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_reorder_pages.htm&release=264.0.0&type=5)**  
    After you upload presentation files, you can reorder the pages to customize the content or improve engagement.
- **[Update and Manage Presentation Versions](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_manage_versions.htm&release=264.0.0&type=5)**  
    Create new versions of existing presentations. Upload new presentation files, remove old content, or reorder the pages.
- **[Remove Presentations](https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_remove_presentations.htm&release=264.0.0&type=5)**  
    Remove presentations from your org when you no longer need them.