---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e14cb3b64e98ef6766c2dea5018451c92b138782e86eeff991ea491716a69da9
title: Capture Next Visit Objectives
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_capture_next_visit_objectives.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_capture_next_visit_objectives.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37180ea584db76de8043aef92afc9381d46d9d3eae1438e9d6e3fe7a96bdafbd
description: Configure next visit objectives so field reps can record goals for future interactions. Add the required section and fields to the page layout.
products:
  - Life Sciences
release: "264"
---
# Capture Next Visit Objectives

Configure next visit objectives so field reps can record goals for future interactions. Add the required section and fields to the page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d206626e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d206626e71 ">Modify page layouts, sections, and fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d206626e71 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d206626e71 ">Access the Admin Console to configure visit settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d206626e71 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

- Configure visit-level objectives to appear on the Visit Engagement page.
- Configure product-level objectives to appear in the Product Discussion section.

1. From the object management settings for provider visits, go to **Page Layouts**.
2. Add a one-column section named Next Visit Objectives to the layout.
    
    That specific section name is required for the section to render correctly.
3. Add the **Provider Visit Next Visit Objective** or **Provider Visit Next Visit Objective Type** fields to the new section.
4. From the App Launcher, find and select **Life Sciences Commercial**, and then click **Admin Console** | **Visit Administration** | **Visit Settings**.
5. In Product Detailing Settings, for Next Visit Product Objectives Fields Type, select **Picklist**, **Text**, or **Picklist and Text**.

Objectives are copied to the next visit for the account.