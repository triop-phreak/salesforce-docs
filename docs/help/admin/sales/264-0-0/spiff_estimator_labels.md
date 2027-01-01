---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97cd1719eae78db28a8d2fbfcb23cdf4cc625408f97539464d55f917d7ee5dbc
title: Set Up a Custom Labels View for the Salesforce Spiff Commission Estimator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_estimator_labels.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_estimator_labels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57e0d3c41db1eb7279f37b7fc5ce171a35ae2a3e6e8398ebfe6e5118dd046afb
description: Create a group and custom labels view for users who can see Salesforce Spiff configuration custom labels, including error messages.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Set Up a Custom Labels View for the Salesforce Spiff Commission Estimator

Create a group and custom labels view for users who can see Salesforce Spiff configuration custom labels, including error messages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49306e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49306e76 ">To edit Salesforce custom groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49306e76 ">(Salesforce) Manage Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49306e76 ">To modify Salesforce custom labels:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49306e76 ">(Salesforce) Customize Application</td>

          </tr>
        </tbody>
      </table>

## Create a Public Group

1. From Setup, in the Quick Find box, enter Public Groups, and then select **Public Groups**.
2. Click **New** and enter these details for the group.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d49306e161-option" id="d49306e165">Label</th><td style="vertical-align:top;" headers="d49306e161-desc d49306e165">Group Name</td></tr><tr class=""><th style="vertical-align:top;" headers="d49306e161-option" id="d49306e174"><kbd>Spiff Configurators</kbd></th><td style="vertical-align:top;" headers="d49306e161-desc d49306e174"><kbd>Spiff_Configurators</kbd></td></tr></tbody></table>
3. All all admin users who have the Spiff Commission Admin permission set assigned to them.
4. Save your changes.

## Create a View

1. From Setup, in the Quick Find box, enter Custom Labels, and then select **Custom Labels**.
2. Click **Create New View** and enter these details.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d49306e230-option" id="d49306e234">View Name</th><td style="vertical-align:top;" headers="d49306e230-desc d49306e234"><kbd>Spiff Commission Estimator</kbd></td></tr><tr class=""><th style="vertical-align:top;" headers="d49306e230-option" id="d49306e244">View Unique Name</th><td style="vertical-align:top;" headers="d49306e230-desc d49306e244"><kbd>Spiff_Commission_Estimator</kbd></td></tr></tbody></table>
3. Specify these filter criteria.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d49306e259-option" id="d49306e263">Field</th><td style="vertical-align:top;" headers="d49306e259-desc d49306e263"><strong class="uicontrol">Namespace Prefix</strong></td></tr><tr class=""><th style="vertical-align:top;" headers="d49306e259-option" id="d49306e273">Operator</th><td style="vertical-align:top;" headers="d49306e259-desc d49306e273"><strong class="uicontrol">equals</strong></td></tr><tr class=""><th style="vertical-align:top;" headers="d49306e259-option" id="d49306e283">Value</th><td style="vertical-align:top;" headers="d49306e259-desc d49306e283"><strong class="uicontrol">SpiffCE</strong></td></tr></tbody></table>
4. On the Restrict Visibility step, select **Visibile to certain groups of users**, and add the Spiff Configurators public group that you created.
5. Save your changes.

Users in the group can see all Spiff Commission Estimator configuration custom labels.

![Spiff Commission Estimator custom labels view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_estimator_custom_labels.png)