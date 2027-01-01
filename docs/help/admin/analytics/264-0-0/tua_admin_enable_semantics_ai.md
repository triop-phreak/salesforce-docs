---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ddafac47109050bbfd2186158c79ce4276d247500944df5d2b7b344a37814d4c
title: Enable Semantics AI in Tableau Next (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_admin_enable_semantics_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_semantics_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 533727e1eea336389ee376508f28df054ad1239e4a39c4865e041bb70b23474d
description: Use Semantics AI to generate calculated fields and to suggest relationships.
products:
  - Tableau Next
release: "264"
---
# Enable Semantics AI in Tableau Next (Beta)

Use Semantics AI to generate calculated fields and to suggest relationships.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note Tableau Next contains pilot or beta services that are subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of these pilot or beta services is at the Customer's sole discretion.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24303e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24303e67 ">To enable Semantics AI :</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24303e67 "><span>Tableau Unmetered Admin or Tableau Next Admin</span> permission set</td>

          </tr>
        </tbody>
      </table>

Semantic AI requires Einstein Generative AI. See [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_ai.htm&release=264.0.0&type=5 "Einstein Generative AI provides summaries and automated visuals in Tableau Next. Tableau requires Einstein generative AI and the Einstein Trust Layer to access AI features. You also need to turn on Einstein generative AI data collection to save feedback and auditing data.").

1. In Tableau Next, click **Administration**, and then click **Settings**.
2. Under General Settings, click **Tableau Next Features**.
3. Turn on **Semantic Authoring AI**.