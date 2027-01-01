---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb9e545ebb83e51e143bdff6402a15477e02c7508d63263dcbcdaaf1638a7dbd
title: Create Custom Generic Sample Limit Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_limit_templates_create_generic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limit_templates_create_generic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eadcfa30b93a005928e8e910482f1f3d1b43858696c7157349f9fe49ca7e082d
description: To apply similar rules or configurations across different teams, geographies, or products with only small changes, create a custom generic template. When you create a custom generic sample limit template, you clone the generic sample limit template provided by Life Sciences Customer Engagement. Your custom generic template includes the default generic template’s rules and conditions.
products:
  - Life Sciences
release: "264"
---
# Create Custom Generic Sample Limit Templates

To apply similar rules or configurations across different teams, geographies, or products with only small changes, create a custom generic template. When you create a custom generic sample limit template, you clone the generic sample limit template provided by Life Sciences Customer Engagement. Your custom generic template includes the default generic template’s rules and conditions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d177025e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d177025e66 ">To create custom generic sample limit templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d177025e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Admin Console**.
2. Select **Sample Limits**.
3. Select **Sample Limit Templates**, and then click **New**.
4. Enter a unique label and API name for the template.
5. Enter a priority number for the template.
    
    The priority determines which template takes precedence when multiple templates apply to the same sample disbursement.
6. To determine what happens when sample limits are violated, select the limit enforcement type.
    - To block additional disbursements, select **Error**.
    - To enable sales reps to decide whether to continue with the disbursement or not, select **Warning**.
7. To make the template available for product assignments, select **Active**.
8. Save your changes.

After you create your template, you can assign the template to products and run jobs to apply sample limit rules to accounts and products.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Initializing sample limits doesn't create new sample limit records when accounts have existing limits from a custom generic template with a higher priority. To create new sample limit records for the account, add another custom generic template with a higher priority and initialize it.