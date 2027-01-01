---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3151696de04420e622f9f2b240723005a03af0f61a046ff436c436274da7de0
title: "Set Up Data 360 for Education: Alumni Engagement Metrics"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_data_cloud_for_education_alumni_engagement_metrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_data_cloud_for_education_alumni_engagement_metrics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 738f4004f08d3f0d5ae65c0ca00670c7e6f61e9c96ce8180a7b62a59e476664c
description: Set up the Data Cloud, Einstein, and Education Cloud elements of the engagement visualization component for Alumni Engagement Metrics.
products:
  - Education
release: "264"
---
# Set Up Data 360 for Education: Alumni Engagement Metrics

Set up the Data Cloud, Einstein, and Education Cloud elements of the engagement visualization component for Alumni Engagement Metrics.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10331e79">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10331e82">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10331e79 ">To configure Alumni Engagement Metrics:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d10331e82 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p>Einstein for Education
                Cloud Access</p>
              <p>AND</p>
              <p>Data Cloud
                Architect</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Prompt Template Manager </p>
            </td>

          </tr>
        </tbody>
      </table>

1. Enable Einstein for Education Cloud.
    1. From Setup, in the Quick Find box, enter Education Cloud, and then select **Set Up Education Cloud**.
    2. Expand the **Set Up Einstein for Education Cloud** section.
    3. Click **Go to Einstein Setup** and then turn on Einstein.
    4. In Set Up Education Cloud, expand **Set Up Einstein for Education Cloud**, and then turn on Einstein Engagement Visualization.
2. Update the Data 360 Salesforce Connector Permission Set.
    1. In Setup, find and select **Permission Sets**.
    2. Click **Data Cloud Salesforce Connector Permission Set**.
    3. Click **System Permissions**, and then click **Edit**.
    4. Select **Access Education Cloud Objects** and **Fundraising User**.
    5. Save your changes.
    6. Click ![Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/actionsmenu.png), and then click **Object Settings**.
    7. Click an object, and then click **Edit**.
    8. In Object Permissions, select **View All Records**.
    9. In Field Permissions, select **Read Access**.
    10. Save your changes.
3. Create data streams to ingest engagement data.
    
    It can be external or from within your Education Cloud org. See [Create a Salesforce CRM Data Stream](https://help.salesforce.com/s/articleView?id=data.c360_a_create_crm_data_stream.htm&language=en_US).
4. Map the DMOs that you want to use in the engagement visualization component.
    
    See [Map Data Model Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_map_custom_data_model_objects.htm&language=en_US).
5. Create a ruleset forl your data platform for linking multiple sources of data into a unified profile.
    
    See [Identity Resolution Rulesets](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_ruleset.htm&language=en_US).
6. Create calculated insights to define and calculate metrics in Data 360.
    
    See [Create a Calculated Insight Using SQL](https://help.salesforce.com/s/articleView?id=data.c360_a_get_started_with_calculated_insights.htm&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note In the SQL Query section, paste the code that you want to use from [Alumni Engagement Metrics Calculated Insights Definitions](https://help.salesforce.com/s/articleView?id=sfdo.ec_education_cloud_calculated_insights_definitions.htm&release=264.0.0&type=5 "Use these sample calculated insights when you set up Alumni Engagement Metrics.").
7. Create a flow for the grounding data.
    
    See [Alumni Engagement Metrics Flows](https://help.salesforce.com/s/articleView?id=sfdo.ec_alumni_engagement_metrics_flows.htm&release=264.0.0&type=5 "Create flows that query DMO records that you want to use as grounding data in the prompt templates for Alumni Engagement Metrics.").
8. Create a prompt template for Alumni Metrics.
    1. In Setup, find and select **Prompt Builder**.
    2. Click **New Prompt Template**.
    3. Select **Engagement Visualization** as the prompt template type.
    4. Enter a name for the prompt template.
        
        Press Tab to automatically fill the API name.
    5. Click **Next**.
    6. In Prompt Template Workspace, enter the prompt for your flow.
        
        See [Alumni Engagement Metrics Sample Prompts](https://help.salesforce.com/s/articleView?id=sfdo.ec_alumni_engagement_metrics_sample_prompts.htm&release=264.0.0&type=5 "Use these sample prompts for the Engagement Visualization prompt template type when you set up Alumni Engagement Metrics.").
    7. In Resource, find and select your flow.
    8. Save and activate your prompt template.

See Also:

[Create a Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_build_template.htm&language=en_US)