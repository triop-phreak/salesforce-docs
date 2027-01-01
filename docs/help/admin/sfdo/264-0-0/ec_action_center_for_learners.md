---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5046d9da93321f079b0ffde79a8b6e50e3f9e928ae019219fa980af0166728ab
title: Action Center for Learners
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_action_center_for_learners.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_action_center_for_learners.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cb6d5b4f09459bfb284b58ceda417adddb214979a883c83ce2fa07e92ff273a
description: In your learner portal, learners can track care plans, action plans, and tasks, update task status, and create self-assigned action plans from applicable templates.
products:
  - Education
release: "264"
---
# Action Center for Learners

In your learner portal, learners can track care plans, action plans, and tasks, update task status, and create self-assigned action plans from applicable templates.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75422e76">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75422e79">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d75422e76 ">To set up your learner portal with the Action Center
              component:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d75422e79 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Create and Set Up Experiences</p>
            </td>

          </tr>
        </tbody>
      </table>

In Action Center, learners can:

- View all the care plans, action plans, and tasks associated with their contact, case, and program enrollment records.
- View the overall progress and update the status of their tasks.
- View the action plan templates that are applicable to them, and use them to create self-assigned action plans.

Use Experience Builder to add and configure the Action Center component to your learner portal. If you use the Education Portal template to create your learner portal, Action Center is available on the Home tab by default.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note To create an Experience Cloud site, first turn on Digital Experiences for your org and register the domain. See [Enable Digital Experiences](https://help.salesforce.com/s/articleview?id=experience.networks_enable.htm). Also make sure that you're a member of the site, either as a Salesforce admin, or an Experience admin, publisher, or builder.

1. From Setup, in the Quick Find box, enter All Sites, and then select **All Sites** under Digital Experiences.
2. Create or select a site. See [Set Up an Education Portal](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_an_education_portal.htm&release=264.0.0&type=5 "Provide a tailored self-service site for a variety of learners with Experience Builder. Brand your portal and add ready-to-use or custom Lightning components, layouts, and themes.").
3. Create a page for Action Center:
    1. Click the Page Properties icon, and select **\+ New Page**.
    2. Select **Standard Page**, and then select a preferred layout for the page.
    3. Enter a name for the page. For example, Action Center.
    4. Enter the necessary details, and then click **Create**.
4. Click **Components**, and then drag the Action Center component to your preferred location on the new page.
5. To duplicate or delete the component, or to assign users, use the Action Center dropdown menu.
6. Select the pre-configured tabs that you want to show on Action Center. For example, Care Plans, Action Plans, and Tasks.
7. Apply other customizations as necessary, then preview and publish the site. See [Customize Sites with Experience Builder](https://help.salesforce.com/s/articleview?id=experience.community_designer_overview.htm).

- **[Action Plans for Learners](https://help.salesforce.com/s/articleView?id=sfdo.ec_action_plans_for_learners.htm&release=264.0.0&type=5)**  
    Advisors can create reusable action plan templates for learners to use in Action Center and assign plans from a learner’s case. Learners can use templates that apply to their contact, open case, or support program, and add tasks when permitted.