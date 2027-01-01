---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20ffc8298becfb3ae9f7c64bfd4ca8ed61ad6e0eb12079d05def5681849d8a8c
title: Create a Care Plan Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_care_template_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_care_template_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8b00ef8d425186d8b758cf44331bedad1c04213ccc2af5fa430fdc7289eadcc
description: You can use care plan templates to create standardized and reusable care plans, and add template problems, goals, and tasks for specific health needs.
products:
  - Health
release: "264"
---
# Create a Care Plan Template

You can use care plan templates to create standardized and reusable care plans, and add template problems, goals, and tasks for specific health needs.

### Required Editions

To create a care plan template along with its associated problems, goals, and tasks, use the Care Plan Templates tab. You can add any additional fields you need to the Care Plan Template object’s page layout.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19043e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19043e69 ">To create, update, or delete a care plan template</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19043e69 "> Create, Read, Edit, and Delete on Care Plan Template</td>

          </tr>
        </tbody>
      </table>

1. From the Health Cloud - Admin Home page, select the Care Plan Templates tab, and click **New**.
2. Enter the following:
    
     
    | Field | Description |
    | --- | --- |
    | Care Plan Template Name | Name of the care plan template. |
    | Description | Provide a brief description of the template and its intended use. |
    | Active | Select to activate this care plan template and make it available to apply to a patient or member. |
    | Cloned From | Name of the original template that this template was cloned or copied from. |
    | Category | The category of treatment plan the care plan template belongs to. |
3. Click **Save**. The Care Plan Template you created opens in a new tab.
4. In the related list, create the template problems, template goals, and template tasks you want in your care plan template.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note After you create a care plan template, make sure you create and add template problems, template goals, or template tasks to it. If you try to use a blank care plan template to create a care plan, you’ll get a validation error. To create a blank care plan, use the **Start a Blank Care Plan** button in the care plan creation flow instead.