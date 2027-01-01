---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c63a5a222d98b87afb20c8d1eb397478c2aceb5a4e0bd8b02f0d2133414b1fbc
title: Configure Data for Your Engagement Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agent_sdr_setup_data_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_setup_data_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5dc6b171e5b48512579a99dcb85e07d11c03cc8df4ec6867e045e64ffb365366
description: To manage the data your agent uses to answer questions and complete tasks, select or create a data library in Agentforce Data Library Setup.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Configure Data for Your Engagement Agent

To manage the data your agent uses to answer questions and complete tasks, select or create a data library in Agentforce Data Library Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Sales and Einstein for Sales.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23113e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23113e63 ">To view and configure agents in Agent Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23113e63 ">Configure Engagement Agent</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23113e63 ">To upload files to a <span>Data 360</span> data library:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23113e63 ">Data Cloud Admin</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_note.png)

Note The Agentforce Lead Nurturing name has changed to Agentforce Engagement. The new name better describes the work the agent does to nurture existing prospects and differentiates it from the Agentforce Lead Generation agent template.

1. On the Salesforce Go Agentforce for Sales page, in the Configure Data for Your Agent section, click **Go to Agentforce Data Library Setup**.
2. In Data Library Setup, choose an existing data library or create a new one.
3. Upload text, HTML, or PDF files containing specific information like product descriptions, price sheets, white papers, etc.
    
    You can upload up to 4 MB for text or HTML files, or 100 MB for PDF files. Your agent uses the information in these files to generate specific and accurate replies.