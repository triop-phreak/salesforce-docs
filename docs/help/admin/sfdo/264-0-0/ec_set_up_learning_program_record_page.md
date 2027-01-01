---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ba12ccf290777becfb85b14badbb9be17e424dde8400ce09b6418e2a6545dd2
title: Set Up Learning Program Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_learning_program_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_learning_program_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 731b21954fc58c291758c0fa0034cbde6e17eb267291e46e4f264bdb155919f9
description: Configure the record page for the learning program object in Education Cloud.
products:
  - Education
release: "264"
---
# Set Up Learning Program Record Page

Configure the record page for the learning program object in Education Cloud.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d143989e81">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d143989e84">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d143989e81 ">To set up the learning program record
              page:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d143989e84 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p>View Setup &amp;
                Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

- **[Create a Record Page](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_learning_program_record_page.htm&release=264.0.0&type=5)**  
    Create a record page for the learning program plan requirement object in Lightning App Builder.
- **[Add Components to the Learning Program Record Page](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_learning_program_record_page.htm&release=264.0.0&type=5)**  
    Add components to the learning program record page to show details, related lists, activity, notes, and files.
- **[Finish the Learning Program Page Setup](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_learning_program_record_page.htm&release=264.0.0&type=5)**  
    Finish configuring the record page, and then activate it.

## Create a Record Page

Create a record page for the learning program plan requirement object in Lightning App Builder.

See [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleview?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5).

After you create the page, move on to the next section to add components.

## Add Components to the Learning Program Record Page

Add components to the learning program record page to show details, related lists, activity, notes, and files.

Add the components as shown in this screenshot.

![Learning program record page layout template with callouts on the components to add to the page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/learning_program.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note You must customize some tabs when you add components to the record page. See [Add and Customize Tabs on Lightning Pages Using the Lightning App Builder](https://help.salesforce.com/s/articleview?id=platform.lightning_app_builder_customize_lex_pages_add_tabs.htm&type=5).

1. Drag the **Highlights Panel** component to the top section (1).
2. Drag the **Tabs** component to the left column (2).
3. Click **Details** and add the **Record Detail** component (3).
4. Click **Related** and add the **Related Lists** component (4).
5. Drag the **Tabs** component to the right column. Change the tab names to Activity and Notes & Files (5).
6. Click **Activity** and add the **Activities** component (6).
7. Click **Notes & Files** and add the **Related List - Single** component (7). For Related List, select **Notes**.
8. Add another **Related List - Single** component below Notes (7). For Related List, select
    
    **Files**.
9. Save your work.

## Finish the Learning Program Page Setup

Finish configuring the record page, and then activate it.

### Enable Notes

To show the Notes related list on the record page, enable Notes.

1. From Setup, in the Quick Find box, enter Notes, and then select **Notes Settings**.
2. Select **Enable Notes**.
3. Save your changes.

### Edit Page Layout

To prevent duplication, we recommend that you remove **Notes & Attachments** from the Related Lists component.

1. From Setup, click **Object Manager**.
2. Select **Learning Program**.
3. Click **Page Layouts** and click **Learning Program Layout**.
4. Click **Related Lists** and remove **Notes & Attachments**.
5. Save your changes.

### Activate the Record Page

After you configure your page, make it visible to your users. See [Activate Lightning Experience Record Pages](https://help.salesforce.com/s/articleview?id=platform.lightning_app_builder_customize_lex_pages_activate.htm&type=5).