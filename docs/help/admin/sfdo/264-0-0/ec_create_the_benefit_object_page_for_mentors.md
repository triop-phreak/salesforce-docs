---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09c0fcbc8ad7517107d4840536df0515ba8403864dbcbe02946da011285b9cb0
title: Create the Benefit Object Page for Mentors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_the_benefit_object_page_for_mentors.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_the_benefit_object_page_for_mentors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a4e150ffde1223dd3589d2fea56241bd1bb27c2247d490f469a0be64cbd0e38
description: Create a page for your Education Cloud Mentoring portal where mentors can see the details of a selected benefit.
products:
  - Education
release: "264"
---
# Create the Benefit Object Page for Mentors

Create a page for your Education Cloud Mentoring portal where mentors can see the details of a selected benefit.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28196e76">User Permission Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28196e79">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28196e76 ">To create and configure a page for your mentoring portal:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d28196e79 ">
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
2. Next to your site that you use for your mentor portal, click **Builder**.
3. Click ![Page Properties icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_exp_cloud_page_properties.png), and then click **New Page**.
4. Select **Object Pages**.
5. Select **Benefit**, and then click **Create**.
6. Click **Create**.
7. On the Benefit Detail page, remove all the content.
8. Click ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_expcloud_components.png), and then drag the Flexcard component to the Content area. From Flexcard Name, select **MentoringBenefitRecordPage**.
9. Assign your mentor profile as the audience for this page. See [Assign an Audience to a Page Variation](https://help.salesforce.com/s/articleview?id=experience.networks_audiences_page_variations.htm&type=5).