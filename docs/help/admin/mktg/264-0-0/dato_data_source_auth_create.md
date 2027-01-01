---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d05d68e089dd613974809e628e5f3c4e2a55d2c620c941b4534605205cd3be4a
title: Create a Data Source Authentication in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_source_auth_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_source_auth_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e1ea274ead7053cbf095bced02c94c4ee8e2ce52ad5e0ce5834107c34de06dd
description: Create a data source authentication manually via the Connect & Mix tab so you can easily connect to different API connectors. During this process you can decide who has access to this authentication and who can create data streams with it.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Data Source Authentication in Marketing Cloud Intelligence

Create a data source authentication manually via the Connect & Mix tab so you can easily connect to different API connectors. During this process you can decide who has access to this authentication and who can create data streams with it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33746e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33746e38 ">To create a data source authentication:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33746e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. On the **Connect & Mix** tab, click **Data Streams** and then **Data Source Authentication**.
2. Click **Add New**.
3. From the **Add Authentication** dropdown, select the name of the API connector you’re authenticating.
4. Click **Create**.
5. Enter the required details and then save your details.
6. Select who can view and use your credentials:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Public</strong></td><td class="slds-cell-wrap">Everyone can see and use these credentials.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Shared</strong></td><td class="slds-cell-wrap">Only specific users can access these credentials.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Private</strong></td><td class="slds-cell-wrap">Only the creator of this data source authentication can create and modify data streams with these credentials.</td></tr></tbody></table>
7. If you selected **Shared**, mark the email addresses of users who can access and share these credentials.
8. Select the level at which you want to share the API credentials, either account or workspace level.
9. Save your work.