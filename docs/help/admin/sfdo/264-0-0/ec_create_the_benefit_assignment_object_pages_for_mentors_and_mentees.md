---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6bae6a457fb8d67c3059adc9c663c90cc411963d3a82dd5d08c9da877bb411e
title: Create the Benefit Assignment Object Pages for Mentors and Mentees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_the_benefit_assignment_object_pages_for_mentors_and_mentees.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_the_benefit_assignment_object_pages_for_mentors_and_mentees.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c52fd268b7fe587a7874beea8b7043c56a33540cfda4d2ca11fe9b8d42f5b37
description: Create a page for your Education Cloud Mentoring portal where mentors and mentees can see who they are assigned to for a Mentoring benefit.
products:
  - Education
release: "264"
---
# Create the Benefit Assignment Object Pages for Mentors and Mentees

Create a page for your Education Cloud Mentoring portal where mentors and mentees can see who they are assigned to for a Mentoring benefit.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18673e76">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18673e79">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18673e76 ">To create a page for your mentoring portal:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d18673e79 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p>Create and Set Up Experiences </p>
              <p>AND </p>
              <p>View Setup and Configuration </p>
              <p>AND </p>
              <p>Be a member of the site AND View Setup and Configuration AND an experience admin, publisher, or builder in that site </p>
              <p>AND </p>
              <p>OmniStudio Admin </p>
              <p>AND </p>
              <p style="margin-bottom:0;">OmniStudio User </p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Next to your site, click **Builder**.
3. Click ![Page Properties icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_exp_cloud_page_properties.png), and then click **New Page**.
4. Select **Object Pages**.
5. Select **Benefit Assignment**, and then click **Create**.
6. Click **Create**.
7. On the Benefit Assignment Detail page, click ![Page Properties icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_exp_cloud_page_properties.png).
8. For Benefit Assignment Detail, click ![Page Action icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_exp_cloud_page_action.png) and select **Page Settings**.
9. For Layout, click **Change**.
10. Select **2 Columns, 1:2 ratio**, and then click **Change**.
11. Drag the Record Banner component from the Content area to the Content Header area.
12. Assign the Record Banner component to your mentee profile. See [Assign an Audience to a Component](https://help.salesforce.com/s/articleview?id=experience.networks_audience_component.htm&type=5).
13. Click ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_expcloud_components.png), and then drag the Benefit Assignment Highlights component to the Content Header area.
14. Assign the Benefit Assignment Highlights component to your mentor profile. See [Assign an Audience to a Component](https://help.salesforce.com/s/articleview?id=experience.networks_audience_component.htm&type=5).
15. Click ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_expcloud_components.png), and then drag the Flexcard component to the Sidebar area. For Flexcard Name, select **MentoringParticipantCard**.
16. In the Content area, delete the Record Information Tabs component.
17. Click ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_expcloud_components.png), and then drag the Tab Layout component to the Sidebar area.
18. In the Tab Layout window, click **Add**.
19. Enter a name for each tab.
    1. Click **Tab 1**, enter Disbursements, and save your changes.
    2. Click **Tab 2**, enter Details, and save your changes.
    3. Click **Tab 3**, enter Interaction Summaries, and save your changes.
    4. Click **New Tab**, enter Action Plans, and save your changes.
20. In the Tab Layout component in the Content area, click **Disbursements**.
21. Click ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_expcloud_components.png), and then drag the Related Record List component to the Disbursements area.
    1. In Parent Record Id, enter {!recordId}.
    2. In Related List Name, enter BenefitDisbursementBenefitAssignments.
22. In the Tab Layout component in the Content area, click **Details**.
23. Click ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_expcloud_components.png), and then drag the Record Detail component to the Details area. For Record Id, enter {!recordId}.
24. In the Tab Layout component in the Content area, click **Interaction Summaries**.
25. Click ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_expcloud_components.png), and then drag the Related Record List component to the Interaction Summaries area.
    1. In Parent Record Id, enter {!recordId}.
    2. In Related List Name, enter Deals.
26. Click ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_expcloud_components.png), and then drag the Related Record List component to the Action Plans area.
    1. In Parent Record Id, enter {!recordId}.
    2. In Related List Name, enter ActionPlans.