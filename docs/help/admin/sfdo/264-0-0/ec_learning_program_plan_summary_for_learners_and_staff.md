---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da30cd68ca88fb94361abedd5350056225b42e892b1887a52bfc1abf20723c64
title: Learning Program Plan Summary for Learners and Staff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_learning_program_plan_summary_for_learners_and_staff.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_learning_program_plan_summary_for_learners_and_staff.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb32ee7a1fce5618431e2f2227ca666a45aced86f7b41cf6723a131c30879a25
description: Enable learners to view the details of a learning program plan on the learner portal.
products:
  - Education
release: "264"
---
# Learning Program Plan Summary for Learners and Staff

Enable learners to view the details of a learning program plan on the learner portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

Use the Learning Program Plan Summary component from Education Cloud on your Experience site to enable learners to view the details of a learning program plan, such as the description, requirements, and the details of the associated learning programs. Use the Program Plan Builder to build your learning program plans, and then show the plans as a list on the learner portal. Learners can click any program plan from the list to conveniently view its details in a comprehensive view.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note The list view also shows the draft learning program plans. However, learners can’t view the details of the draft plans in Learning Program Plan Summary.

Registrar staff can view the details on the Program Plan Summary tab on the record page of the respective learning program plan.

## Set Up Your Org for Learning Program Plan Summary

Configure your org to enable learners to use the Learning Program Plan Summary component.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121033e91">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121033e91 ">To set up your org:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121033e91 ">Education Cloud Full Access</td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure to turn on Academic Operations. See [Set Up the Academic Operations App](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_academic_operations_app.htm&release=264.0.0&type=5 "Configure Academic Operations in Education Cloud to create academic courses and programs, define learning outcomes, manage academic schedules, and configure eligibility and policy rules.").

1. Enable access to the required objects:
    1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
    2. Under Default Sharing Settings, click **Edit**.
    3. Provide these access permissions for the objects:
        
        | Object | Default Internal Access | Default External Access |
        | --- | --- | --- |
        | Learning | Public Read Only | Public Read Only |
        | Learning Achievement | Public Read Only | Public Read Only |
2. To provide access to learner portal users, assign the Education Cloud for Experience Cloud Access permission set. See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleview?id=platform.perm_sets_manage_assignments.htm).

## Set Up Your Learner Portal with Learning Program Plan Summary

Use Experience Builder to add the Program Plan Summary component to your learner portal.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121033e216">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121033e216 ">To set up your learner portal with the Learning Program Plan Summary
              component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121033e216 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Create and Set Up
                Experiences</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note To create an Experience Cloud site, first enable Digital Experiences for your org and register the domain. See [Enable Digital Experiences](https://help.salesforce.com/s/articleview?id=experience.networks_enable.htm). Also make sure that you're a member of the site, either as a Salesforce admin, or an experience admin, publisher, or builder.

1. From Setup, in the Quick Find box, enter All Sites, and then select **All Sites** under Digital Experiences.
2. Select a site or create a site. See [Set Up an Education Portal](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_an_education_portal.htm&release=264.0.0&type=5 "Provide a tailored self-service site for a variety of learners with Experience Builder. Brand your portal and add ready-to-use or custom Lightning components, layouts, and themes.").
3. In Experience Builder, add a list page for learning program plans on the theme navigation menu:
    1. Click the theme navigation menu to view its settings.
    2. Set the Max Items to Display field as required.
    3. Click **Edit Default Navigation**, and then select **Add Menu Item**.
    4. Configure the new menu item for learning program plans:
        
        | Field | Value |
        | --- | --- |
        | Name | Learning Program Plans |
        | Type | Salesforce Object |
        | Object Type | Learning Program Plan |
        | Default List View | All Learning Program Plans |
    5. Save your changes.
4. Add Learning Program Plan Summary to a learning program plan object page:
    1. Create an object page for the learning program plan object. See [Create Custom Pages with Experience Builder](https://help.salesforce.com/s/articleview?id=experience.community_builder_create_page.htm).
    2. On the Learning Program Plan Detail page, remove the components that aren’t required.
    3. Click **Components**, and then drag the **Learning Program Plan Summary** component to the page.
5. Apply additional customizations as required, then preview and publish the site. See [Customize Sites with Experience Builder](https://help.salesforce.com/s/articleview?id=experience.community_designer_overview.htm).