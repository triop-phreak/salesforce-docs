---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47f4d87388de809a18151f3836a266916549f8fb070ca4787b7db5afe7642b64
title: Clone the Template Data Processing Engine Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/use_job_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.use_job_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 048640bbc50fc17bc6ac1d599a82fd5ca6bfbee53a781536e921e422baa1e849
description: Loyalty Management provides a set of template Data Processing Engine definitions that can be used to automate processes for your loyalty program. Admins can clone these templates and customize them based on your loyalty program’s requirements. After the cloned definition is modified and activated, it’s available in the Flow Builder as an action. Use the action to run the definition at your required frequency.
products:
  - Loyalty Management
release: "264"
---
# Clone the Template Data Processing Engine Definitions

Loyalty Management provides a set of template Data Processing Engine definitions that can be used to automate processes for your loyalty program. Admins can clone these templates and customize them based on your loyalty program’s requirements. After the cloned definition is modified and activated, it’s available in the Flow Builder as an action. Use the action to run the definition at your required frequency.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35925e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35925e72 ">To clone a Data Processing Engine definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35925e72 ">
              <ul>
                <li>Modify All Data</li>

                <li>Customize Application</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note You can’t run template Data Processing Engine definitions.

1. From Setup, in the Quick Find box, enter Data Processing Engine, and then select **Data Processing Engine**.
2. Click the name of a Data Processing Engine that is marked as a Template and the Process Type is Loyalty.
    
    For example, the Aggregate Fixed Non-Qualifying Points in Expiration Ledgers
3. Click **Save As**.
4. Enter the details of the definition and select the Process Type as Loyalty.
    
    Make sure Use as a template is deselected.
5. Save the changes.
6. Modify the definition based on your loyalty program’s requirement.
7. Click **Activate**.

The Data Processing Engine definition is now available in the Flow Builder as an action. The action has the same name as the definition.