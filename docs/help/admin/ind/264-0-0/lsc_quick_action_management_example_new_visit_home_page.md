---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ddd958bc0de9f8a1afbc141be6fe0d607085fed877b0bbcc49808f930e527ef
title: Configure a New Visit Action on the Home Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_quick_action_management_example_new_visit_home_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management_example_new_visit_home_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad7a888a0aad54d16a87c445967dfadec8ec38165f5610c12f1eaa4862d46ad1
description: Configure a Quick Action on the Home Page to start the New Visit creation flow without going to a record page.
products:
  - Life Sciences
release: "264"
---
# Configure a New Visit Action on the Home Page

Configure a Quick Action on the Home Page to start the New Visit creation flow without going to a record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d170655e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d170655e66 ">To configure home page actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d170655e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Life Sciences Commercial**, select **Admin Console**, then click **Quick and Custom Action Administration**, click **Quick Actions**, and click **New**.
2. Enter values in these fields.
    
     
    | Field | Value |
    | --- | --- |
    | Label | New Visit |
    | Name | New\_Visit |
    | Action Name | New Visit |
    | Location | Home Page |
    | Sort Order | Any number |
    | Profiles | Select a profile that matches the rep, for example, Field Sales Representative. |
    | SObject | Visit |
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)
    
    Important Select a profile or permission set. If both are empty, the home page action doesn't appear.
3. Save the action.