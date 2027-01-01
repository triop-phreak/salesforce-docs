---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 915bbe00922dcecf45e73dc89eaa559814c9da4cf4806af6e7f5523207825e36
title: Update Care Program, Care Program Product, and Action Plan Template Page Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_engagement_execution_provider_compliance_actionplan_pagelayouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_engagement_execution_provider_compliance_actionplan_pagelayouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a576f0a1e731f93ec3a00cbe417b289bc5d99ec53a59d135836cbe599b058483
description: "When you set the category to Provider Engagement Compliance (PEC) on care programs and care program products, certain fields become mandatory. Because these fields aren't available in the default page layouts, add these fields manually to the page layouts. Add relevant fields in the page layouts for three objects: Care Program, Care Program Product, and Action Plan Template. Adding these fields to the page layouts make sure that users can successfully save records and comply with provider engagement requirements."
products:
  - Life Sciences
release: "264"
---
# Update Care Program, Care Program Product, and Action Plan Template Page Layouts

When you set the category to Provider Engagement Compliance (PEC) on care programs and care program products, certain fields become mandatory. Because these fields aren't available in the default page layouts, add these fields manually to the page layouts. Add relevant fields in the page layouts for three objects: Care Program, Care Program Product, and Action Plan Template. Adding these fields to the page layouts make sure that users can successfully save records and comply with provider engagement requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d229884e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d229884e66 ">To update page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d229884e66 ">Life Science Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Update Care Program Page Layout

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. Select **Care Program**, and then scroll to the Page Layouts section.
3. Select the page layout that you want to modify (for example, Care Program Layout).
4. From the Fields section in the palette, locate and drag these fields to the appropriate section on the layout:
    
    - Announce Date
    - Recycle Start Date
    - Extension End Date
    - Modification End Date
5. Save your changes.

Update Care Program Product Page Layout

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. Select **Care Program Product**, and then scroll to the Page Layouts section.
3. Select the page layout that you want to modify (for example, Care Program Product Layout).
4. From the Fields section in the palette, locate and drag the LS Marketable Product field to the appropriate section on the layout:
5. Save your changes.

Update Action Plan Template Page Layout

1. From the App Launcher, find and select **Action Plan Templates**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)
    
    Important Action Plan Templates are design-time objects that aren't accessible through the standard Object Manager. You must use the App Launcher to access and configure them.
2. From the record page, click the gear icon and select **Edit Object**.
3. Click **Page Layouts**.
4. Select the page layout that you want to modify.
5. From the Fields section in the palette, locate and drag these fields to the appropriate section on the layout:
    
    - Last Cycle Behavior
    - Restart Behavior
    - IsPreCycleRequired (optional)
    - Subcategory (optional)
    - IsStopAllowAfterCompletion
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note While only two fields are mandatory, we recommend adding all four fields to ensure complete functionality when the action plan type is set to Provider Engagement Compliance.
6. Save your changes.