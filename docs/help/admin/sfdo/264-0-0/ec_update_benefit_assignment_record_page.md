---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6d9a51d1be0f24ab950097a693bfa8c8e9b7e32f6c629f752f060309afcfd61
title: Update Benefit Assignment Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_update_benefit_assignment_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_update_benefit_assignment_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c65497b35f675e659a58a5062ca2b2d85fa903563ab1ebef75a7187e532378d
description: Create and add a button to launch the flow to compare and assign mentors. When you run the screen flow on the benefit assignment page, the flow uses the fields from the mentoring profile to compare a mentee with potential mentors.
products:
  - Education
release: "264"
---
# Update Benefit Assignment Record Page

Create and add a button to launch the flow to compare and assign mentors. When you run the screen flow on the benefit assignment page, the flow uses the fields from the mentoring profile to compare a mentee with potential mentors.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89601e38">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89601e41">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89601e38 ">To update record pages:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d89601e41 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p>View Setup &amp; Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

![Screenshot of a benefit assignment record page with the Assign a Provider button added to it](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_benefit_assignment.png)

1. From the object management settings for Benefit Assignment, select **Buttons, Links, and Actions**.
2. Click **New Button or Link**.
3. In Label, enter Assign a Provider. Press Tab to automatically fill the Name field.
4. From Display Type, select **Detail Page Button**.
5. From Behavior, select **Display in new window**.
6. From Content Source, select **URL**.
7. In the text box, enter the URL for your copy of the Mentoring: Match Mentor and Mentee screen flow. Make sure to include the input variable for Benefit Assignment and a return URL.
    
    For example, /flow/<your\_flow\_name>?BenefitAssignmentId={!BenefitAssignment.Id}&retUrl=/{!BenefitAssignment.Id}.
8. Save your changes.
9. From the object management settings for Benefit Assignment, select **Page Layouts**.
10. Click the page layout that you want to add the button to.
11. In Salesforce Mobile and Lightning Experience Actions, click **override the predefined actions**.
12. Click **Buttons**, and then drag **Assign a Provider** to the Salesforce Mobile and Lightning Experience Actions section.
13. Arrange the buttons as necessary, and then save your changes.