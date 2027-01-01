---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f73ae62bf2c9c81918ab0190593175f93018d9161bc1cfc780a38ea86c906964
title: CRM Analytics Metadata Bridge Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_analytics_metadata_bridge_prereqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_prereqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb28e203eb6c10b6fe2467de88dc88126fc97ed95c984310a84d531234ccff22
description: Using the CRM Analytics Metadata Bridge requires the appropriate licenses, org and user account setup, and permissions assigned to user accounts.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# CRM Analytics Metadata Bridge Prerequisites

Using the CRM Analytics Metadata Bridge requires the appropriate licenses, org and user account setup, and permissions assigned to user accounts.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d179326e36">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d179326e36 ">Run the CRM Analytics Metadata Bridge setup flow</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d179326e36 ">Data Cloud Architect, Tableau Next Admin, and CRM Analytics Admin permission
              sets</td>

          </tr>
        </tbody>
      </table>

Before you run the CRM Analytics Metadata Bridge, verify that your org has these features enabled:

- Data 360, CRM Analytics, and Tableau Next.
- Einstein generative AI. See [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US).
- The Tableau Next **Data Pro - Semantic Model Curation** admin setting. In Tableau Next, go to **Administration** | **Settings** and enable **Data Pro - Semantic Model Curation**.