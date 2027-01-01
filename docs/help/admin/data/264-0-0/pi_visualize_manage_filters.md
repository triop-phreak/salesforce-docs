---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d76d5dabe8bbcd51506c158ef37c8019ded1c99b74f9d7a2de69ca4cc2ad3a2
title: Save and Reuse Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_visualize_manage_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_visualize_manage_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59375283bb4dc453b22827cb4ce0547fcb90b535b0cd0b7275e9efd0e9d074d0
description: Save a filter to reapply it later, manage the criteria in a filter, and reuse a filter as a template across event logs.
products:
  - Data 360
release: "264"
---
# Save and Reuse Filters

Save a filter to reapply it later, manage the criteria in a filter, and reuse a filter as a template across event logs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d22673e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22673e55 ">To save and reuse filters:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22673e55 ">Filter logs</td>

          </tr>
        </tbody>
      </table>

Build the filter criteria that you want to save. See [Filter an Event Log](https://help.salesforce.com/s/articleView?id=data.pi_visualize_filter_log.htm&release=264.0.0&type=5 "Narrow your analysis to a subset of cases or events by applying filter criteria in the Filter Log window.").

A saved filter links to a specific event log. A filter template is portable, so that you can apply the same criteria to another log.

1. Manage the criteria in the Filter Log window.
    1. To add a criterion, click the **Add** icon.
    2. To edit a criterion, double-click it.
    3. To remove one criterion, click its **Delete** icon. To remove all criteria, click the **Delete-all** icon.
    4. To reorder criteria, use the up and down arrows.
2. Save a filter.
    1. Configure the criteria, and then click **OK**.
    2. Click **Save as**.
    3. In the Save Filter Criteria dialog, enter a name and description, and then click **OK**.
3. Open a saved filter.
    1. In the Filter Log window, click **Open**.
        
        The saved filters for the current log appear. To see filters from other logs, select **Show all my filters**.
    2. Select a filter to apply it.
4. Delete a saved filter.
    1. Click **Open** to show the saved filters.
    2. Select the filter, and then click the **Delete** icon.
5. To share a template, click **Download** to save it as a JSON file. To use a template that someone shares with you, click **Upload** before you apply it.