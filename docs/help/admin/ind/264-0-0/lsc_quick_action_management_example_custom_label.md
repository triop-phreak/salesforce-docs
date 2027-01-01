---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3dcda1a201b8f512a19c38686af805b133702f2343680359b446df564208ad8b
title: Configure a Custom Label on a Quick Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_quick_action_management_example_custom_label.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management_example_custom_label.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02e02672751caefe51bf5cc5206e0b7a9e668b77c5e7a7dee9353b643d42ff6b
description: Configure a Custom Label on a Quick Action to display the correct label in the Life Sciences Cloud mobile app.
products:
  - Life Sciences
release: "264"
---
# Configure a Custom Label on a Quick Action

Configure a Custom Label on a Quick Action to display the correct label in the Life Sciences Cloud mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110567e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110567e66 ">To configure Quick Actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110567e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Life Sciences Commercial**, select **Admin Console**, then click **Quick and Custom Action Administration**, and click **Quick Actions**.
2. Edit an existing action or select **New**.
3. In the **Label** field, enter the API name of the Custom Label you want to use.
4. Enter values in these fields.
    
    For example, to create an email action on the home page:
    
     
    | Field | Value |
    | --- | --- |
    | Label | NewEmail |
    | Name | New\_Email |
    | Action Name | Email |
    | Location | Home Page |
    | Sort Order | Any number |
    | Profiles | Select a matching profile. |
    | SObject | Account |
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)
    
    Important Select a profile or permission set. If both are empty, the home page action doesn't appear.
5. Save the action.