---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1fc7a7a715ede3c737e43d111423d14590d5e5f501eaa92103e725736f7936b
title: Configure the Reports To Field on Person Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_configure_the_reports_to_field_on_person_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_configure_the_reports_to_field_on_person_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af2f67918a73b6db7af9d4bd6345eb069421f854f1f40bf1d2443eacfcba6a79
description: To associate a manager with an employee, turn on the Reports To field on the Person Account object. This is a required step for HR Service setup.
products:
  - Service Cloud
release: "264"
---
# Configure the Reports To Field on Person Account

To associate a manager with an employee, turn on the Reports To field on the Person Account object. This is a required step for HR Service setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d158717e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158717e55 ">To configure the Reports To field on the Person Account object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d158717e55 ">HrServiceWorkspaceHrPsnl</td>

          </tr>
        </tbody>
      </table>

As a prerequisite, enable the Person Accounts object to make the Reports To field available in the org. See [Enable Person Accounts](https://help.salesforce.com/s/articleView?id=sales.account_person_enable.htm&type=5&language=en_US).

1. Add the Reports To field to the Person Account page layout.
    
    See [User Interface Elements for the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.customize_layoutcustomize_pd_elements.htm&type=5&language=en_US)
2. From Setup, in the Quick Find box, enter Person Accounts, and then select **Person Accounts**.
3. Turn on **Reports To Field on Person Account**.