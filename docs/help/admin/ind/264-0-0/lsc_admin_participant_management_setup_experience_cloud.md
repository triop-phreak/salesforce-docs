---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34bf2f3e8074ae1d417c9c38475325a5358170b4e3d6ffba58557361826c791e
title: Set Up Experience Cloud Site for Participant Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_setup_experience_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_setup_experience_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cee99f619ec24d212d67c4041f19e75d386cca0e519d35bbc1d24bd5a269eca9
description: Provide a seamless experience for candidates who wish to participate in clinical trials using Experience Cloud. You can help your users build an engaging site that features the Criteria-Based Search and Filter widget, which enables candidates to easily find trials that match their criteria and start the prescreening and registration process. You can create multiple sites within your organization for different purposes and transition between them effortlessly.
products:
  - Life Sciences
release: "264"
---
# Set Up Experience Cloud Site for Participant Management

Provide a seamless experience for candidates who wish to participate in clinical trials using Experience Cloud. You can help your users build an engaging site that features the Criteria-Based Search and Filter widget, which enables candidates to easily find trials that match their criteria and start the prescreening and registration process. You can create multiple sites within your organization for different purposes and transition between them effortlessly.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important To use the Participant Management features on Experience Cloud, users require the Customer Community Plus license.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d151437e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d151437e66 ">To create an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d151437e66 ">
              <p>Create and Set Up Experiences</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d151437e66 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d151437e66 ">
              <p>Be a member of the site AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the site AND View Setup and Configuration AND an experience admin,
                publisher, or builder in that site</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d151437e66 ">To publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d151437e66 ">
              <p>Be a member of the site AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the site AND an experience admin or publisher in that site</p>
            </td>

          </tr>
        </tbody>
      </table>

To set up an Experience Cloud site, you must first enable Digital Experiences. For more information, see [Enable Digital Experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&type=5&language=en_US).

If you haven’t already created an Experience Cloud site, see [Create an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_creating.htm&type=5&language=en_US).

1. From Setup, under Digital Experiences, find and select **All Sites**.
2. To open the site that you want to add Criteria-Based Search and Filter components to, in the Action column, click **Builder**.
3. From Experience Builder Settings, click **General**, and then select the Public Access option.
4. Add the Criteria-Based Search and Filter widget to your Experience Cloud site homepage.
    1. In the Experience Cloud builder, go to Components, then find and select Criteria-Based Search and Filter, and then drag the component onto the home page.
    2. Click the Criteria-Based Search and Filter widget pane that you added, and then click **Select**.
    3. In the Search Configurations page, move the Trial Search Configuration from the Available pane to the Selected pane, and click **OK**. For more information, see [Create Search Configuration for Trial Search](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_setup_search_configuration.htm&release=264.0.0&type=5 "Configure the trial search settings to tailor result relevance and display options.").
5. Create a new page in your Experience builder.
    1. On the Experience Cloud builder, on the top tool bar, click ![Community builder page properties icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/community_builder_page_properties_gear.png) to open the page's properties.
    2. Click **New Page** at the bottom of the window.
    3. In the New Page window, click **Object Pages**.
    4. In New Object Pages window, find and select **Research Study**.
    5. Click **Create**, and then click **Create**.
6. [Change the content layout in the Experience builder.](https://help.salesforce.com/s/articleView?id=experience.community_builder_change_layout.htm&language=en_US)
    1. On the Experience Cloud builder, on the top left corner, click **Home** to open the Pages menu.
    2. Expand Research study, and in the Research Study Detail option, click **Page Actions**, and then click **Page Settings**.
    3. In the Properties tab, go to Layout, and click **Change**.
    4. In the Change Content Layout window, under Current Layouts, select 2 columns, 2:1 ratio.
    5. Click **Change**.
7. [Add Flexcards to the Experience Cloud page](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_flexcard_to_an_experience_page_25183.htm&type=5&language=en_US).
    1. TrialManagementResearchStudyHighlights
    2. TrialManagementResearchStudyDetails
    3. TrialManagementResearchStudySites
    4. TrialManagementResearchStudyLaunchEligibilityCheck
    5. TrialManagementTrialEligibilityCriteria
8. Configure access for guest or unauthenticated users.
    1. On the Experience builder, click ![Community builder settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/community_builder_settings.png) on the left sidebar.
    2. In the General tab, under Guest User Profile, click **<Site\_Name> Profile** link.
    3. In the Profiles Setup page, click **Edit**.
    4. Under General User Permissions, select **Enables consumers and partners to execute OmniScripts, DRs, Cards through a Community or off platform**.
    5. Under Standard Object Permissions, give Read access to Omni Data Transformations, Omni Processes, and Omni UI Cards.
9. [Clone the permission set licenses](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_clone_permission_sets.htm&language=en_US) for participant management and omnistudio, and then assign them to guest users.
    1. On the Experience Cloud builder, click ![Community builder settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/community_builder_settings.png) on the left sidebar.
    2. In the General tab, under Gues User Profile, click **<Site\_Name> Profile** link.
    3. On the user profile page, click **View Users**.
    4. Select the name of the guest user.
    5. In the Permission Set Assignments section, click **Edit Assignments**.
    6. From the Available Permission Sets list, select the permission set licenses that you cloned and move them to the Enabled Permission Sets list.
        
        For example, Clinical Trial Guest, Omnistudio User, Omnistudio User.
    7. In addition, also add a Criteria-Based Search and Filter for Experience Cloud permission set license.
    8. Save your changes.
10. Go back to the Experience cloud builder and publish your Experience Cloud site.

#### See Also

- [Create Search Configuration for Trial Search](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_setup_search_configuration.htm&release=264.0.0&type=5 "Configure the trial search settings to tailor result relevance and display options.")
- [Clone and Assign Permission Set Licenses for Participant Management Guest User](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_clone_permission_sets.htm&release=264.0.0&type=5 "Participant Management provides built-in permission set licenses that you can clone and customize to give access to your guest users. You must also clone and modify Omnistudio user permission set license to assign them to the guest users.")