---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf5a9730109711caf0b6839772b7770f64721ae02b5db4647c20a6d5ffc1eb24
title: Set Up Learning Foundation Item Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_learning_foundation_item_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_learning_foundation_item_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d15c80c297d3694ffe8cbeee1307111dc60c63d346160d1a7978e3356d2847d
description: Configure the record page for the learning foundation item object in Education Cloud.
products:
  - Education
release: "264"
---
# Set Up Learning Foundation Item Record Page

Configure the record page for the learning foundation item object in Education Cloud.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To set up the learning foundation item record page: | Education Cloud Full Access |

- **[Create a Record Page](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_learning_foundation_item_record_page.htm&release=264.0.0&type=5)**  
    Create a record page for the learning foundation item object in Lightning App Builder.
- **[Add Components to the Record Page](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_learning_foundation_item_record_page.htm&release=264.0.0&type=5)**  
    Add components to the learning foundation record page to show highlights and details.
- **[Activate the Record Page](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_learning_foundation_item_record_page.htm&release=264.0.0&type=5)**  
    After you configure your page, make it visible to your users.

## Create a Record Page

Create a record page for the learning foundation item object in Lightning App Builder.

See [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleview?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5).

After you create the page, add components to it.

## Add Components to the Record Page

Add components to the learning foundation record page to show highlights and details.

Add the components as shown in this template.

![Learning Foundation Item record page layout template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/learning_foundation_item.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note You must customize some tabs when you replicate this template. See [Add and Customize Tabs on Lightning Pages Using the Lightning App Builder](https://help.salesforce.com/s/articleview?id=platform.lightning_app_builder_customize_lex_pages_add_tabs.htm&type=5)

- Drag the **Highlights Panel** component to the top section (1).
- Drag the **Tabs** component to the left column. Be sure to remove the **Related** tab (2).
- Click **Details** and add the **Record Detail** component (3).

After you add the components, save your changes and move on to the next section.

## Activate the Record Page

After you configure your page, make it visible to your users.

See [Activate Lightning Experience Record Pages](https://help.salesforce.com/s/articleview?id=platform.lightning_app_builder_customize_lex_pages_activate.htm&type=5).