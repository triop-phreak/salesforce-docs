---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a2d499c4762e50eb2f64aee930624dae8586d0599097df9385fc6ff236b64e5
title: Unify Legacy Engagement Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mke_configure_unify_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mke_configure_unify_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8049c388079948d738e4e7d2db0aae9d09f094ec8148a361ff6755431637450b
description: Some legacy Marketing Cloud Engagement data isn’t compatible with Marketing Cloud Next features. If it’s necessary to modify your Engagement data, you can do it in Setup.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Unify Legacy Engagement Data

Some legacy Marketing Cloud Engagement data isn’t compatible with Marketing Cloud Next features. If it’s necessary to modify your Engagement data, you can do it in Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Marketing Cloud Engagement <strong>Pro+</strong>, <strong>Corporate+</strong>, and <strong>Enterprise+</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70531e61">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70531e61 ">To update the data configuration manually:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70531e61 ">A Salesforce account with the Marketing Admin and <span>Data Cloud Architect</span>
            permission sets.</td>

        </tr>
      </tbody>
    </table>

If you connected Marketing Cloud Engagement to Data 360 before November 11, 2025, your account isn’t eligible to use the unified reporting system. In these accounts, data for Marketing Cloud Engagement isn’t available in the Marketing Performance or Analytics sections.

To get started, after you connect your Engagement data, go to **Marketing Cloud** | **Marketing Features** | **Marketing Cloud Engagement** | **Unify Data**. Follow the steps to [update your data configuration](https://help.salesforce.com/s/articleView?id=mktg.mke_configure_unify_data_prepare.htm&release=264.0.0&type=5 "To help you unify your data, we provide a CSV file that lists the processes in your org that need to be updated. Generate the CSV file, update your data mapping, then use the file to make the necessary changes.") and [manage your incoming and existing data](https://help.salesforce.com/s/articleView?id=mktg.mke_configure_unify_data_manage.htm&release=264.0.0&type=5 "After you update your data configuration, update your incoming Marketing Cloud Engagement data to the unified data model. Then, update the model for your existing Engagement data.").

If you don’t see a Unify Data page, your configuration is compatible with Marketing Cloud Next and you don’t need to do anything else.

- **[Update Your Data Configuration](https://help.salesforce.com/s/articleView?id=mktg.mke_configure_unify_data_prepare.htm&release=264.0.0&type=5)**  
    To help you unify your data, we provide a CSV file that lists the processes in your org that need to be updated. Generate the CSV file, update your data mapping, then use the file to make the necessary changes.
- **[Manage Incoming and Existing Engagement Data](https://help.salesforce.com/s/articleView?id=mktg.mke_configure_unify_data_manage.htm&release=264.0.0&type=5)**  
    After you update your data configuration, update your incoming Marketing Cloud Engagement data to the unified data model. Then, update the model for your existing Engagement data.