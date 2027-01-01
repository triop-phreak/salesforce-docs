---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 056f741da948f165d09862a3d3b65904b250058cc167d4487cf2e7986a3c245d
title: Add Show List Member Details to a Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/add_show_list_member_details_to_a_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.add_show_list_member_details_to_a_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3c29b6dbe89087d07a04b9f4e06deb9d12d2c7f6c224d270cc0ad372e74a7bd
description: Get a quick view of an actionable list member’s basic information with the Show List Member Details component. The Show List Member Details component shows details such as the member’s name, phone number, address details, account type, and annual revenue. The component also shows Action Launcher that lets you quickly launch processes to create a case, lead, or any other record as per your business needs.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add Show List Member Details to a Page

Get a quick view of an actionable list member’s basic information with the Show List Member Details component. The Show List Member Details component shows details such as the member’s name, phone number, address details, account type, and annual revenue. The component also shows Action Launcher that lets you quickly launch processes to create a case, lead, or any other record as per your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Starter</strong>, and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.actionable_list_members_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access Actionable List Members in their Salesforce org through supported editions, add-ons, and permissions.">required add-ons</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5767e78">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5767e78 ">To add Show List Member Details to a page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5767e78 ">Actionable Segmentation permission set</td>

          </tr>
        </tbody>
      </table>

Ensure that OmniStudio is installed in the Salesforce org.

1. Edit an Actionable List record page in Lightning App Builder.
2. If the Show List Member Details component is missing from the page, perform these steps:
    1. Add the FlexCard component to the page layout.
    2. From FlexCard Name, select **Show List Member Details**.
3. To customize the Show List Member Details component, clone the component in OmniStudio and then modify it.
    1. From the App Launcher, search for and select **OmniStudio**.
    2. In the OmniStudio app, from the navigation bar, select **FlexCards**.
    3. Search for and select the **Show List Member Details** flexcard, and open the latest version.
    4. Click **Clone**, provide the details, and save the changes.
4. If you clone or create a component, to ensure that the flexcard can fetch the context of the actionable list member to show the relevant information, add the recordid and objectApiName context attributes in the custom LWC properties.
    1. From the App Launcher, search for and select **OmniStudio**.
    2. In the OmniStudio app, from the navigation bar, select **FlexCards**.
    3. Select the flexcard that you want to customize, and open the latest version.
    4. Select the component that’s used as the LWC highlights panel, and click the **Properties** tab.
    5. In the Attributes section, add the recordid and objectApiname attributes along with any other attribute that you want to add.
        
        ![Configure Show List Member Details Card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/sales_innovations/images/actionable_list_members/actionable_list_members_show_list_member_details.png)
5. Save your changes, and then activate your page, if needed.