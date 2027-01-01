---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a01bb388b93ff539f9307410f6ea3a82b8e4ff2e06c897fee58c6b1444b62b1
title: Set Up Course Offering Schedule Template Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_course_offering_schedule_template_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_course_offering_schedule_template_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54dec67db3ec7098242a0ffc842857930bbc5f51f7578b3f558929818dc10aae
description: Configure the record page for the course offering schedule template object in Education Cloud.
products:
  - Education
release: "264"
---
# Set Up Course Offering Schedule Template Record Page

Configure the record page for the course offering schedule template object in Education Cloud.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To set up the course offering schedule template record page: | Education Cloud Full Access |

- **[Create a Record Page](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_course_offering_schedule_template_record_page.htm&release=264.0.0&type=5)**  
    Create a record page for the course offering schedule template object in Lightning App Builder.
- **[Add Components to the Record Page](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_course_offering_schedule_template_record_page.htm&release=264.0.0&type=5)**  
    Add components to the course offering schedule template record page to show details, related lists, and activity.
- **[Finish Page Setup](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_course_offering_schedule_template_record_page.htm&release=264.0.0&type=5)**  
    Finish configuring the record page, and then activate it.

## Create a Record Page

Create a record page for the course offering schedule template object in Lightning App Builder.

See [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleview?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5).

After you create the page, move on to the next section to add components.

## Add Components to the Record Page

Add components to the course offering schedule template record page to show details, related lists, and activity.

Add the components as shown in this template.

![Course Offering Schedule Template record page layout template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/course_offering_schedule_template.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note

You must customize some tabs when you replicate this template. See [Add and Customize Tabs on Lightning Pages Using the Lightning App Builder](https://help.salesforce.com/s/articleview?id=platform.lightning_app_builder_customize_lex_pages_add_tabs.htm&type=5).

- Drag the **Highlights Panel** component to the top section (1).
- Drag the **Tabs** component to the left column.
- Click **Details** and add the **Record Detail** component (3).
- Click **Related** and add the **Related Lists** component (4).
- Drag the **Tabs** component to the right column. Remove one of the tabs and change the remaining tab name to Activity (5).
- Click **Activity** and add the **Activities** component (6).

After you add the components, save your changes and move on to the next section.

## Finish Page Setup

Finish configuring the record page, and then activate it.

### Activate the Record Page

After you configure your page, make it visible to your users. See [Activate Lightning Experience Record Pages](https://help.salesforce.com/s/articleview?id=platform.lightning_app_builder_customize_lex_pages_activate.htm&type=5).

### Edit Page Layout

To prevent duplication, we recommend that you remove **Notes & Attachments** from the Related Lists component.

1. From Setup, click **Object Manager**.
2. Select **Course Offering Schedule Template**.
3. Click **Page Layouts** and click **Course Offering Schedule Template Layout**.
4. Click **Related Lists** and remove **Notes & Attachments**.
5. Save your changes.