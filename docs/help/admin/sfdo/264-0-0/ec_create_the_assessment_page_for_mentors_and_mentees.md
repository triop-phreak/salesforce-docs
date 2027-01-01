---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 340a45cec1627e0122e577995951a0ce0558ad696e5582d03da2773c8e937b07
title: Create the Assessment Page for Mentors and Mentees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_the_assessment_page_for_mentors_and_mentees.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_the_assessment_page_for_mentors_and_mentees.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 237f7744ba0db302dfab292a22452005dab88c0415f98a4aadcc394fe335b185
description: Create pages for mentors and mentees to display assessment questions and responses.
products:
  - Education
release: "264"
---
# Create the Assessment Page for Mentors and Mentees

Create pages for mentors and mentees to display assessment questions and responses.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80236e38">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80236e41">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80236e38 ">To create a page for your mentoring portal:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d80236e41 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p>Create and Set Up Experiences</p>
              <p>AND</p>
              <p>View Setup and Configuration</p>
              <p>AND
              </p>
              <p>Be a member of the site AND View Setup and Configuration AND an experience admin, publisher, or builder in that site
              </p>
              <p>AND
              </p>
              <p>OmniStudio Admin
              </p>
              <p>AND
              </p>
              <p style="margin-bottom:0;">OmniStudio User
              </p>
            </td>

          </tr>
        </tbody>
      </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Next to your site, click **Builder**.
3. Click ![Page Properties icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_exp_cloud_page_properties.png), and then click **New Page**.
4. Select **Standard Page**, choose **Flexible Layout**, and then click **Next**.
5. Enter the name Assessment View. Press Tab to automatically fill the URL field.
6. Click **Create**.
7. Click **Components** on the top left, and drag the **Omniscript for Experience Cloud** component to the new page.