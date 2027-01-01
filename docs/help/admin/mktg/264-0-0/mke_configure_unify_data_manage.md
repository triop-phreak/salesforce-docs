---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82e61e0866d001918d6c34efeb5744913f31b9506b8d6a8848cce28f6d087388
title: Manage Incoming and Existing Engagement Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mke_configure_unify_data_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mke_configure_unify_data_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d479ea93ba6a7ba478db6f879e66692e97266035025a54c19c77d6097b9d29b4
description: After you update your data configuration, update your incoming Marketing Cloud Engagement data to the unified data model. Then, update the model for your existing Engagement data.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Manage Incoming and Existing Engagement Data

After you update your data configuration, update your incoming Marketing Cloud Engagement data to the unified data model. Then, update the model for your existing Engagement data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Marketing Cloud Engagement <strong>Pro+</strong>, <strong>Corporate+</strong>, and <strong>Enterprise+</strong> editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10350e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10350e68 ">To update the data model for incoming or existing Engagement data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10350e68 ">A Salesforce account with the Marketing Admin permission set.</td>

          </tr>
        </tbody>
      </table>

1. Log in to Salesforce.
2. In Salesforce Setup, go to **Marketing Cloud** | **Marketing Features** | **Marketing Cloud Engagement** | **Unify Data**.
3. Manage your incoming data.
    
    This action applies to new data from Marketing Cloud Engagement.
    
    1. In the Manage Incoming Data section, click **Select Data Model**.
    2. In the confirmation window, select **Unified**.
    3. Click **Select** to confirm.
4. Manage your existing data.
    
    This action updates your existing data to use the same data model you selected for your legacy data.
    
    1. In the Manage Existing Data section, click **Update Data Model**.
    2. Confirm that you want to update the data model.