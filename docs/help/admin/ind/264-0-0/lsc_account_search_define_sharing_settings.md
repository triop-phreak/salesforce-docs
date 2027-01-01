---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd5912fa6573e2f5af45fd36295991e1bc628f383a96bdaeb40f8d24332293d2
title: Define Sharing Settings for Account Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_search_define_sharing_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_define_sharing_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87f4ee6225cc61c7c59d77bea97addc504f047769ac08c3efd46ffacf9d25533
description: Ensure the automatic update of searchable HCP data in the batch job runs successfully by configuring the Care Specialty object’s sharing settings.
products:
  - Life Sciences
release: "264"
---
# Define Sharing Settings for Account Search

Ensure the automatic update of searchable HCP data in the batch job runs successfully by configuring the Care Specialty object’s sharing settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102165e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102165e68 ">To define sharing settings for account search:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102165e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, find and select **Sharing Settings**.
2. In the Organization-Wide Defaults section, click **Edit**.
3. For the Care Specialty object, set the default internal access to Public Read Only.
4. Save your changes.