---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3aace10acd005c6ecfaf9f644b79d8bde23e60b97f176fd1f858a19d1e78cc4
title: Data Builds the Foundation for Marketing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_datacloud_mktgnext.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_datacloud_mktgnext.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8374fd25197f4171cd67c55a84e58b12f633e735a919e80ad28a0583a45df7e
description: Data 360 works together with Marketing Cloud Next to help marketers build and optimize marketing campaigns with personalization, AI, and data-driven insights.
products:
  - Data 360
release: "264"
---
# Data Builds the Foundation for Marketing

Data 360 works together with Marketing Cloud Next to help marketers build and optimize marketing campaigns with personalization, AI, and data-driven insights.

## About Marketing Cloud Next

Marketing Cloud Next brings the power of the platform to your team’s marketing efforts. You can integrate multiple data sources with Data 360, build content with Experience Cloud, power complex customer journeys with Flow Builder, and optimize with Agentforce along the way.

## Working Together

Marketing Cloud Next relies on Data 360 for certain functionality, such as segmentation. Although a marketer can accomplish their tasks in the Marketing app, some admin and data tasks require visiting the Data 360 app to complete.

By default, the Marketing app includes these Data 360 tabs.

- Identity Resolutions–Admins use identity resolution to build rulesets that dictate how incoming data is unified for marketing use.
- Segments–Marketers use segments to identify target audiences for marketing campaigns.
- Profile Explorer–Marketers use Profile Explorer to review how data relates to unified account and unified individual records.

For other data tasks, visit the Data 360 app or ask an admin to add the tabs to the Marketing app. These Data 360 tabs are useful for a marketing admin.

- Data Streams–During setup, an admin deploys data streams that connect Marketing Cloud Next with Salesforce CRM and other external client apps.
- Data Graphs–An admin can configure data graphs that provides the customer and product data used in basic content personalization.
- Data Lake Objects and Data Model Objects–A data analyst reviews and configures object fields and mappings that store ingested data.
- Data Model–A data analyst creates custom objects and builds or reviews object relationships.

## Considerations

Before you enable or use Marketing Cloud Next, review these considerations.

- Some marketing tasks, such as data ingestion, segmentation, and sending test emails, use consumption-based pricing. Agentforce features also consume credits.
- A default data space is created when you first enable Marketing Cloud Next. Most marketing features are preconfigured to work with this data space. When using a custom data space, marketing users must remember to select the correct data space during certain tasks.
- To ingest and map data for Marketing Cloud Next, use a unique identifier that relates to a primary key in each DMO or source table. For example, to map people data from CRM, map Lead ID to Individual ID.
- If you use Data 360with Marketing Cloud Engagement, we recommend that you select Subscriber ID as the primary key for people data.

## Resources

Learn more about how Data 360 and Marketing Cloud Next work together.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:26.954177897574123%">
          <col style="width:73.04582210242587%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74720e143">JOB</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74720e146">Resource</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="JOB" class="slds-cell-wrap" style="vertical-align:top;" headers="d74720e143 ">Get Started</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d74720e146 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:20px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/landing_knowledge_base.png" alt="Knowledge icon"></span>
                <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_overview.htm&amp;type=5&amp;language=en_US" target="_blank">
                  <u> Getting Started with Marketing Cloud Next Setup</u>
                </a>
              </p>
              <p style="margin-bottom:0;">
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:20px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/landing_knowledge_base.png" alt="Knowledge icon"></span>
                <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_overview.htm&amp;type=5&amp;language=en_US" target="_blank">
                  <u>
                    </u></a><u><a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_quick_start_parent.htm&amp;type=5&amp;language=en_US" target="_blank">
                      <u> Marketing Cloud Quick Start Guides</u>
                    </a>
                  </u>
                
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="JOB" class="slds-cell-wrap" style="vertical-align:top;" headers="d74720e143 ">Prepare and Connect Data</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d74720e146 ">
              <p>
                <a name="c360_a_datacloud_mktgnext__image_scx_2ys_fdc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:20px;margin-bottom:0;" id="c360_a_datacloud_mktgnext__image_scx_2ys_fdc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/landing_knowledge_base.png" alt="Knowledge icon"></span>
                <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_audiences_people_records.htm&amp;type=5&amp;language=en_US" target="_blank">
                  <u> People Records in Marketing Cloud Next</u>
                </a>
              </p>
              <p style="margin-bottom:0;">
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:20px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/landing_knowledge_base.png" alt="Knowledge icon"></span>
                <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_data_kits_ref.htm&amp;type=5&amp;language=en_US" target="_blank">
                  <u> Configure Your Marketing Data</u>
                </a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="JOB" class="slds-cell-wrap" style="vertical-align:top;" headers="d74720e143 ">Unify Data</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d74720e146 ">
              <a name="c360_a_datacloud_mktgnext__image_a2r_p1s_fdc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:20px;margin-bottom:0;" id="c360_a_datacloud_mktgnext__image_a2r_p1s_fdc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/landing_knowledge_base.png" alt="Knowledge icon"></span>
              <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_data_identity_resolution.htm&amp;type=5&amp;language=en_US" target="_blank">
                <u> Configure Identity Resolution Rulesets for Marketing Cloud Next</u>
              </a>
            </td>

          </tr>
          <tr class="">
            <td data-label="JOB" class="slds-cell-wrap" style="vertical-align:top;" headers="d74720e143 ">Personalize Content</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d74720e146 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:20px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/landing_knowledge_base.png" alt="Knowledge icon"></span>
                <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_data_graph_setup.htm&amp;type=5&amp;language=en_US" target="_blank">
                  <u> Set Up Personalization Features</u>
                </a>
              </p>
              <p style="margin-bottom:0;">
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:20px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/landing_knowledge_base.png" alt="Knowledge icon"></span>
                <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization_data_sources.htm&amp;type=5&amp;language=en_US" target="_blank">
                  <u> Manage Data Sources for Email Personalization</u>
                </a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="JOB" class="slds-cell-wrap" style="vertical-align:top;" headers="d74720e143 ">Create Segments</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d74720e146 ">
              <p>
                <a name="c360_a_datacloud_mktgnext__image_ovj_rmx_mdc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:20px;margin-bottom:0;" id="c360_a_datacloud_mktgnext__image_ovj_rmx_mdc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/landing_knowledge_base.png" alt="Knowledge icon"></span>
                <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_audiences_segmentation.htm&amp;type=5&amp;language=en_US" target="_blank">
                  <u> Understanding Segmentation in Marketing Cloud Next</u>
                </a>
              </p>
              <p style="margin-bottom:0;">
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:20px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/landing_knowledge_base.png" alt="Knowledge icon"></span>
                <a href="https://salesforce.vidyard.com/watch/pYSx1g586XaaKhwWZG6KW6" target="_blank">
                  <u> Marketing Audiences: Create a Segment</u>
                </a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="JOB" class="slds-cell-wrap" style="vertical-align:top;" headers="d74720e143 ">Leverage AI</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d74720e146 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:20px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/landing_knowledge_base.png" alt="Knowledge icon"></span>
                <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm&amp;type=5&amp;language=en_US" target="_blank">
                  <u>Agentforce and Generative AI Usage and Billing</u>
                </a>
              </p>
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:20px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/landing_knowledge_base.png" alt="Knowledge icon"></span>
                <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_einstein_copilot_in_mc.htm&amp;type=5&amp;language=en_US" target="_blank">
                  <u> Agentforce in Marketing Cloud Next</u>
                </a>
              </p>
              <p style="margin-bottom:0;">
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:20px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/landing_knowledge_base.png" alt="Knowledge icon"></span>
                <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_audiences_segment_cocreate.htm&amp;type=5&amp;language=en_US" target="_blank">
                  <u> Create a Segment with AI</u>
                </a>
              </p>
            </td>

          </tr>
        </tbody>
      </table>