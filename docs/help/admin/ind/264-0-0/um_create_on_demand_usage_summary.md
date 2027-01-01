---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d981f4e3f4ad668d91816e186672fdfdc59f36259ee7e11349bbadac57726202
title: Create an On-demand Usage Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_create_on_demand_usage_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_create_on_demand_usage_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3c589b54d8dd331e75cb164088dd03b148a3fa8b04ab2ab02c81d9e6eb10874
description: Create comprehensive usage summaries that the admin can use to generate reports.
products:
  - Revenue Cloud
release: "264"
---
# Create an On-demand Usage Summary

Create comprehensive usage summaries that the admin can use to generate reports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d141281e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d141281e60 ">To create usage summaries:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d141281e60 ">
              <p>Usage Management Run Time User</p>
              <p style="margin-bottom:0;">Data Pipelines Base User</p>
            </td>
          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important To access the Transaction Journals list view page, assign the Profile user View All Records Standard Object permission for the Transaction Journals object. See [Edit Object Permissions in Profiles](https://help.salesforce.com/s/articleView?id=platform.perm_sets_object_perms_edit.htm&type=5&language=en_US).

1. From the App Launcher, find and select **Transaction Journals**.
2. On the Transaction Journals list view page, click **Summarize**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note The Summarize button is available only for users with System Admin access.
    
    A new usage summary is created.

To view the newly created usage summary, go to the Usage Summary list view.