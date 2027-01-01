---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35d9c975a1861faabbf8d899ff33c8eda5c0605978d732c361d3706e71afe18d
title: Troubleshoot Buyer Engagement Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_agent_buyer_engagement_troubleshooting_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_agent_buyer_engagement_troubleshooting_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d147971e1b07a9825a0cdbfbb61151087da7425bcd50748b61891da2d3d632e2
description: Resolve common issues with setting up the Buyer Engagement agent.
products:
  - Marketing
release: "264"
---
# Troubleshoot Buyer Engagement Setup

Resolve common issues with setting up the Buyer Engagement agent.

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77882e49">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77882e52">Resolution</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d77882e49 ">When you’re building an agent in guided configuration, Preview Agent doesn’t
              show the personalized greeting because the selected record isn’t linked to a unified
              profile with engagement data.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d77882e52 ">
              <p>
                To preview the personalized greeting, select a record connected to a Unified
                Individual with existing engagement data in your Data Graph. To find a record that meets these requirements, follow these steps:
              </p>
              <ul>
                <li>In Data Cloud, go to Data Explorer and view the records for your data graph.
                  <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_view_your_data.htm&amp;language=en_US" target="_blank">Learn how in Salesforce Help</a>.
                </li>

                <li>Select a Unified Individual who has engaged with the Data Graph. The Last
                  Engagement Time column has a value for that row.</li>

                <li>Look up the record that’s associated with the Unified Individual by searching the first name and
                  last name.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>