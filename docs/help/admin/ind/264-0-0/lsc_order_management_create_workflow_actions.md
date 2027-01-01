---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45e37a508e5a78f8a29fb05ff393c7996c9377708e0083db4a0e0342d116e1ec
title: Create Workflow Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_create_workflow_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_create_workflow_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6168c8c98b8e04f17f94f228ae9a4d4ca302b3225304acd00e604ebaa743d65
description: Before configuring stages, create the two workflow actions that appear as buttons on the Quote record page.
products:
  - Life Sciences
release: "264"
---
# Create Workflow Actions

Before configuring stages, create the two workflow actions that appear as buttons on the Quote record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d213076e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d213076e66 ">To create workflow actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d213076e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Admin Console**.
2. Select **Workflow Configuration**, and then select **Workflow Actions**.
3. Click **New**.
4. Create the Submit action.
    1. Click **New** and then select **Update Record**.
    2. For Action Name and Button Name, enter **Submit**.
    3. For Object, select **Quote**.
    4. For Field API Name, select **Status**.
    5. For New Field Value, enter **Submitted**.
5. Create the Request for Unlock action.
    1. Click **New** and then select **Update Record**.
    2. For Action Name and Button Name, enter **Request for Unlock**.
    3. For Object, select **Quote**.
    4. For Field API Name, select **Status**.
    5. For New Field Value, enter **Request for Unlock**.
6. Save your changes.