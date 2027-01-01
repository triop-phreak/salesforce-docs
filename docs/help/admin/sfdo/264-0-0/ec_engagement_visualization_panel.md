---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f631070ad4654e7ac934b68c6d6e3b81f61e8e0e33dc421967e373217582db17
title: Engagement Visualization Panel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_engagement_visualization_panel.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_engagement_visualization_panel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06c949d23b6e74c94d159eff37bb0b3ff55decd1c1cddf51b754a64dd1a62f32
description: Education Cloud's Engagement Visualization Lightning web component shows the Data 360 calculated insights related to an individual and Einstein generative AI prompt responses grounded in CRM and Data 360 data. You can configure the component to show only calculated insights, only prompt responses, or a combination of both.
products:
  - Education
release: "264"
---
# Engagement Visualization Panel

Education Cloud's Engagement Visualization Lightning web component shows the Data 360 calculated insights related to an individual and Einstein generative AI prompt responses grounded in CRM and Data 360 data. You can configure the component to show only calculated insights, only prompt responses, or a combination of both.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions">
        <caption>Required Editions</caption>
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
                with Education Cloud and the Agentforce for Education add-on license. Einstein
                generative AI is available in Lightning Experience.</p>
              <p style="margin-bottom:0;">To purchase the Agentforce for
                Education add-on, contact your Salesforce account executive.</p>
            </td>

          </tr>
        </tbody>
      </table>

You can use the Engagement Visualization component for any data stream, data model object (DMO), or calculated insight related to an individual DMO, unified individual, or unified individual link. The prompt response is equally flexible. You can configure the Engagement Visualization prompt template type to query virtually any record that you want from Data 360 or your Education Cloud CRM.

To use calculated insights that contain the unified individual DMO in the Engagement Visualization component, create a Contact data stream and map it for the identity resolution process. See [Individual Object Data Modeling Requirements](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_data_modeling_individual.htm&language=en_US).

## Add the Engagement Visualization Panel to Record Pages

Add and configure the Engagement Visualization Panel Lightning web component to the Person Account and Contact record pages.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions">
            <caption>Required Editions</caption>
            <colgroup>
              <col style="width:100%">
            </colgroup>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p>Available in: <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
                    with Education Cloud and the Agentforce for Education add-on license. Einstein
                    generative AI is available in Lightning Experience.</p>
                  <p style="margin-bottom:0;">To purchase the Agentforce for
                    Education add-on, contact your Salesforce account executive.</p>
                </td>

              </tr>
            </tbody>
          </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80407e172">User Permissions
                  Needed</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d80407e175">&nbsp;</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80407e172 ">To add the
                  Engagement Visualization Panel:</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d80407e175 ">
                  <p>Education Cloud Full
                    Access</p>
                  <p>AND</p>
                  <p>Use Einstein Engagement
                    Visualization</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">Manage Prompt
                    Templates</p>
                </td>

              </tr>
            </tbody>
          </table>

1. In the Alumni app, in the App Launcher, find and select **Accounts**.
2. Open a person account record page.
3. Click **Setup**, and then select **Edit Page**.
4. Click **Engagement Details**.
5. Drag the Engagement Panel component to the Engagement Details section.
6. Enter a title for the component.
7. In Explainer Text, enter a description of the component.
8. Select a data space.
9. Select a calculated insight.
    
    See [Enable Calculated Insights for the Education Data Kit](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_cloud_for_education_enable_calculated_insights.htm&release=264.0.0&type=5 "To use the calculated insights that come with the Education data kit, create and activate the calculated insights from the installed data kit in Data 360. A calculated insight is a multidimensional metric that you can analyze and use to build segments.").
10. Select **UnifiedIndividual\_dtm** as the individual object reference.
11. Select **Unified Link Individual** as the unified individual link.
12. Select **Show count**.
13. Select **VolunteerismActivities\_c** as the count field.
14. Select **Show status**.
15. Select **VolunteerismStatus\_c** as the status field.
16. Select **Use prompt response**.
17. Select the prompt template that you want to use.
18. Select **Show prompt response button**.
19. Enter the label text for the button.
    
    For example, enter Run my prompts.
20. Save your changes.