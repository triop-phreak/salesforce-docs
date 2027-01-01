---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a99e3c7b5cbc0fbd242732c9202b33958db477b15489096b9283d607bdf7304
title: Updating Multiple Report Fields Inline
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_inline_editing.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_inline_editing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4614942c53206808e4850c4fbab4478dcd7ad69779f5ab2c602a48e260e405d9
description: Keep records up to date by editing field values directly on tabular, summary, and matrix reports.
products:
  - Cross Cloud
release: "264"
---
# Updating Multiple Report Fields Inline

Keep records up to date by editing field values directly on tabular, summary, and matrix reports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59910e89">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59910e89 ">To create, edit, and delete reports in private folders:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59910e89 ">Create and Customize Reports</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59910e89 ">To create, edit, and delete reports in public and private folders:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59910e89 ">Report Builder OR Report Builder (Lightning Experience)</td>

        </tr>
      </tbody>
    </table>

A column is editable when these conditions are met for Object Permissions, Field Level Security, and Page Layout.

- You have edit access to the associated object.
- You have edit access to the associated field.
- The associated field is included and editable in the page layout assigned to your profile.
- The record's Name field is included in the report.

Inline editing isn’t supported for these columns.

- Opportunity Amount
- Polymorphic fields, such as an Owner field or an activity’s Related To field
- Columns associated with objects that Record Types aren’t available for, such as User
- Lookup fields that are entirely null (have no values) in the report results
- Columns that are directly associated with junction objects
- Task and event object fields

These data types are supported.

- Text
- Text Area
- Phone
- Email
- URL
- Checkbox
- Number
- Percent
- Currency
- Date
- Picklist
- Picklist (Multi-select)

These guidelines apply when editing field values inline.

- To enable inline editing on the report run page, select **Enable Field Editing**.
- When you apply an edit to a cell, the background color changes to indicate that a new value is stored locally. Change one or more values, and then save your changes.
- You can edit a maximum of 100 values at one time across multiple rows and columns.
- In each row, you can edit a maximum of 12 report columns at one time.
- There can be additional restrictions on inline editing of multiple fields based on the underlying Salesforce objects, custom settings, and dependencies among the fields that you’re modifying.
- If a field is configured with a matching rule and 'Allow with Alert' is selected, you can't save the record during inline editing if you change the field value to one that duplicates another record. To save the duplicate record, use the Record view.
- Lookup filters aren’t applied to picklist field values. Be sure to select values that are valid for the record that you’re editing.
- To edit text fields inline, your report query needs the record ID column. Add a long text area field to your report to include this column in the query.
- You can edit state and country/territory fields if state and country/territory picklists are enabled. See [Enable and Disable State and Country/Territory Picklists](https://help.salesforce.com/articleView?id=xcloud.admin_state_country_picklist_enable.htm&type=5&language=en_US).
- If you edit a cell that has related cells and the report requires a refresh to obtain up-to-date values, the related cells are marked Pending. When you save your changes, the cells update with the new values.
    
    ![Report showing a edited cell and a related cell marked as pending](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_reports_inline_pending.png)
- If you change a field value and then change another value that’s related to the first value through a lookup, a warning message appears. It indicates that if you continue, you overwrite your first change.
    
    For example in this Opportunities report, the number of employees changed for the Acme Threads account.
    
    ![Inline editing showing a change to the Employee field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_reports_inline_employee_change.png)
    
    You realize that the account name isn’t correct, and enter an inline edit to change it.
    
    ![Inline editing showing a change to the Account Name field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_reports_inline_account_change.png)
    
    With this change, there’s a conflict between the modified number of employees and the number of employees associated with the new account name. A message window shows you that if the edits are saved, the original change in the number of employees is discarded.
    
    ![Message showing the change to be discarded due to an inline editing conflict](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/rd_reports_inline_account_modal.png)