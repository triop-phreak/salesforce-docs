---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cbcdea8484596992fb0dc04868807a86d8a1533edee69ba74db34a26b1ebb9f
title: Create the Program and Program Enrollment Pages for Mentees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_the_program_and_program_enrollment_pages_for_mentees.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_the_program_and_program_enrollment_pages_for_mentees.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71b3268b785243f541625be8fa42b3e15c7693b1bceeb5a063887d4b5deb072c
description: Create pages for your Education Cloud Mentoring portal where mentees can see their available and enrolled programs.
products:
  - Education
release: "264"
---
# Create the Program and Program Enrollment Pages for Mentees

Create pages for your Education Cloud Mentoring portal where mentees can see their available and enrolled programs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d128947e76">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d128947e79">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128947e76 ">To create and configure a page for your mentoring portal: </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d128947e79 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p>Create and Set Up Experiences </p>
              <p>AND </p>
              <p>View Setup and Configuration </p>
              <p>AND </p>
              <p>Be a member of the site AND View Setup and Configuration AND an experience admin, publisher, or builder in that site </p>
              <p>AND</p>
              <p>OmniStudio Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio User </p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Next to the site that you use for your mentee portal, click **Builder**.
3. Click ![Page Properties icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_exp_cloud_page_properties.png), and then click **New Page**.
4. Select **Object Pages**.
5. Select **Program**, and then click **Create**.
6. Click **Create**.
7. On the Program Detail page, remove all the content.
8. Click ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_expcloud_components.png), and then drag the Flexcard component to the Content area. In Flexcard Name, select **EDUProgramMgmtProgramOverview**.
9. Assign your mentee profile as the audience for this page. See [Assign an Audience to a Page Variation](https://help.salesforce.com/s/articleview?id=experience.networks_audiences_page_variations.htm&type=5).
10. Click ![Page Properties icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_exp_cloud_page_properties.png), and then select **Program Enrollment Detail**.
11. Click the **EDUProgramMgmtPgmEnrlRecordPage** flexcard.
12. To hide the Schedule Appointment button on the Program Enrollment page, in Exposed Attributes, enter {"HideScheduleAppointmentButton":true}.
13. Assign your mentee profile as the audience for this page. See [Assign an Audience to a Page Variation](https://help.salesforce.com/s/articleview?id=experience.networks_audiences_page_variations.htm&type=5).