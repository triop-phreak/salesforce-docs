---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04c97e42887c9abaad7de8c132ad2bad2d1f56013e06064b83bcec74ba9505bb
title: View Record Rollup Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rollup_definitions_view_rollup_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_view_rollup_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13b88564431a3fb2ca0bca59fbd43fabb8052d9d78dfe67210a739af01c6512d
description: View record rollup results in a clear and organized format on the record details page of a rollup target object.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# View Record Rollup Results

View record rollup results in a clear and organized format on the record details page of a rollup target object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Financial Services Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.rollup_definitions_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d422e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d422e64 ">To view record rollup results:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d422e64 ">
              <p>Record Aggregation Access permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, select the rollup target object.
    
    For example, in your record rollup definition, if you specified Party Relationship Group as the rollup target object, then select **Party Relationship Group**.
2. Click the record.
3. To view the record rollup results in a clear and organized format, click the relevant tab.
4. To refresh the rollup results instantly, click **Refresh**.
    
    The Refresh option is visible only if on-demand record rollup is enabled in your org and the relevant record rollup definitions are configured for on-demand record rollup.