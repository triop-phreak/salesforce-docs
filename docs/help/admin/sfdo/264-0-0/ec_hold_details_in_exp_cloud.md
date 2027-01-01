---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7792173ba59efdb61fe62b4851201c6b93366c0be262785bb96eae0ce5e3ba68
title: Make Hold Details Available to Experience Cloud Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_hold_details_in_exp_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_hold_details_in_exp_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fde401de9148139d28b5536cb101c7b57f15e5e328012a900117cb9d85059043
description: Assign the right permissions to students and add hold details to your Experience Cloud site for students to resolve their holds.
products:
  - Education
release: "264"
---
# Make Hold Details Available to Experience Cloud Users

Assign the right permissions to students and add hold details to your Experience Cloud site for students to resolve their holds.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud license and Education Cloud Advanced Academic Operations for Experience Cloud add-on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33694e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33694e71 ">To assign permissions and customize the Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33694e71 ">Education Cloud Full Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33694e71 ">To view and manage holds in Experience Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33694e71 ">
              <p>Education Cloud for Experience Cloud</p>
              <p>AND</p>
              <p>Education Cloud Advanced Academic
                Operations for Experience Cloud Access</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Access Education Cloud Advanced
                Academic Operations for Experience Cloud Users</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Add the Regulation Code Violation Detail page to your Experience Cloud site.
    1. From Setup, in the Quick Find box, enter Digital Experiences and then select **All Sites**.
    2. Open the Builder of your Experience Cloud site.
    3. Create an object page for Regulatory Code Violation.
        
        Use the default Regulation Code Violation Detail page.
    4. From the Components panel, drag **Learner Restriction Details** to the page canvas.
    5. Publish your changes.
2. Confirm that the Restrictions tab in the Action Center is turned on.
    1. In the Builder, go to the Home page, and then click the **Action Center** component on the canvas.
    2. In the configuration panel, verify that Restrictions is selected.
        
        The Restrictions tab is the Learner Restrictions Flexcard. Depending on your intended user experience, deselect **Restrictions** in the configuration panel to hide the Restrictions tab in the Action Center. Then add the Learner Restrictions Flexcard to any other page on your Experience Cloud site.

SEE ALSO:

- [Advanced Academic Operations](https://help.salesforce.com/s/articleView?id=sfdo.ec_advanced_academic_operations.htm&release=264.0.0&type=5 "Use Advanced Academic Operations to extend Education Cloud with student information system (SIS) capabilities that streamline and automate academic processes.")