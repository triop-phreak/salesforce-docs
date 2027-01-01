---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0b532cb6bccfd831c181f426ffd8939cb6e675a4a7a563325448e745fc3e8e7
title: Run Your Retention Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/run_your_retention_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.run_your_retention_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8bee310ce7eb0afcc878e8b07245d3a1508239e081440bd78c8bed06b9a7091
description: Put your policy into practice by executing it. You can only run activated policies, and retention policy executions aren’t reversible.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Run Your Retention Policy

Put your policy into practice by executing it. You can only run activated policies, and retention policy executions aren’t reversible.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21030e52">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21030e52 ">To run a Retention Policy:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21030e52 ">ModifyAllData and PrivacyCenter</td>

        </tr>
      </tbody>
    </table>

- To manually run the policy at any time, from the Retention Policies page, find the name of your policy, and click **Run**.
- To run a policy more than one time, deactivate and then reactivate your policy. Click **Run**.
- To deactivate, delete, or edit your policy, find the name of your policy, click the dropdown arrow, and then select an option.

Retention policy executions aren’t reversible. But you can access or manually retrieve retained data using Heroku’s Postgres dataclips or a third-party database tool such as psql or pgAdmin. You can then import this retrieved data into Salesforce using the Data Loader as either a CSV or JSON file.

- **[Confirm Successful Execution Using Run Logs Tab](https://help.salesforce.com/s/articleView?id=xcloud.confirm_successful_execution.htm&release=264.0.0&type=5)**  
    Use the Run Logs tab to check that an execution was successful, identify missed steps, and resolve errors.
- **[Identify and Resolve Failed Execution](https://help.salesforce.com/s/articleView?id=xcloud.identify_and_resolve_failed_execution.htm&release=264.0.0&type=5)**  
    When an execution fails, check that Heroku is properly installed and connected. Then run a report or query to identify the failed records and find possible next steps to resolve the error.