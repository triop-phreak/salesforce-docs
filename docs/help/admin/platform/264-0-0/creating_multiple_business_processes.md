---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: afb067f7dd53320ed93df6a058cb04dd9fe6852f0819c6e0e93e3d765eaefa93
title: Create Multiple Business Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/creating_multiple_business_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.creating_multiple_business_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eaa8ab332d2777819f29ffc419c0e6f67cfbc5c31f2c6b71413186db948364a5
description: Follow these steps to create sales processes, support processes, lead processes, and solution processes.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create Multiple Business Processes

Follow these steps to create sales processes, support processes, lead processes, and solution processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d114341e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114341e72 ">To create or change business
              processes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114341e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Processes in the Quick Find box, then select the appropriate link.
2. Click **New**.
3. Choose an existing process to copy its picklist values into the new process. Select **Master** to copy all available picklist values.
4. Enter a name and description for the new process. The name must be unique within the tab.
5. Click **Save**.
    
    All of the available values in the picklist are displayed. Choose the values that you would like included in the new business process.

Next, add the new business process to a record type, and then make the record type available to users based on profile.