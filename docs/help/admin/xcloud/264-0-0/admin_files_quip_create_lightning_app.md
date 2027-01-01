---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32b8197682003ae86673ed88176ea61fda36bb74dc6f046b9b291275b47ee34f
title: Create a Lightning App for the Quip Associated Documents Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_files_quip_create_lightning_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_files_quip_create_lightning_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 411c9ba06c61a234e024c0eb48e262ba1b0881d3f0983099661a4ad13381202b
description: Get on the path to creating a Quip Associated Documents component that your users can access from records in Salesforce Classic.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Create a Lightning App for the Quip Associated Documents Component

Get on the path to creating a Quip Associated Documents component that your users can access from records in Salesforce Classic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21707e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21707e52 ">To create a Lightning app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21707e52 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Open your Developer Console.
2. Click **File** | **New** | **Lightning Application**.
3. Name your app QuipCard.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-anywhere_app-264-0-0-production-enus/5a456bf0-ee9e-48f2-8942-4de30372974b/images/icon_note.png)
    
    Note QuipCard is the name of the Lightning component. To keep things simple, we recommend using the same name.
4. Copy and paste this code.
    
    ```
    <aura:application extends="ltng:outApp"
             access="global"
             description="LightningOut app for the Quip Card in Classic" >
    </aura:application>
    ```