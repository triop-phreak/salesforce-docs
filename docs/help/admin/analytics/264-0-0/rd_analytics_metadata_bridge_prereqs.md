---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39d630e37a9a088750eba6ba1523cecaa4ce2df1d17583956c774afd740136d7
title: Reports Metadata Bridge Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/rd_analytics_metadata_bridge_prereqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.rd_analytics_metadata_bridge_prereqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 170612b2a936c551a84fc85380b04b90603a6b68bd413a7dacce81937a4953d8
description: Using the Reports Metadata Bridge requires the appropriate licenses, org and user account setup, and permissions assigned to user accounts.
products:
  - Cross Cloud
release: "264"
---
# Reports Metadata Bridge Prerequisites

Using the Reports Metadata Bridge requires the appropriate licenses, org and user account setup, and permissions assigned to user accounts.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24463e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24463e38 ">Run the Reports Metadata Bridge setup flow</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24463e38 ">Data Cloud Architect and Tableau Next Admin permission sets</td>

          </tr>
        </tbody>
      </table>

Before you run the Reports Metadata Bridge, verify that your org has these features enabled:

- Data 360 and Tableau Next.
- Einstein generative AI. See [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US).
- The Tableau Next **Data Pro - Semantic Model Curation** admin setting. In Tableau Next, go to **Administration** | **Settings** and enable **Data Pro - Semantic Model Curation**.