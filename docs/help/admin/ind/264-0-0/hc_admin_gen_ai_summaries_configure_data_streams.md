---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51a97892d002383f6e3cffb1d31f93c2eeadf77e037f5b536084efe75ac15c07
title: Configure Data Streams for Summary Data Model Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_gen_ai_summaries_configure_data_streams.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_configure_data_streams.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f101a9775b74a365ec31293d5b53e0607394136526a6851b12884b45b28a31df
description: To bring external data such as claims, prior authorizations, appeals, or grievances into your summaries, turn on Data Cloud and configure data streams that populate the summary Data Model Objects.
products:
  - Health
release: "264"
---
# Configure Data Streams for Summary Data Model Objects

To bring external data such as claims, prior authorizations, appeals, or grievances into your summaries, turn on Data Cloud and configure data streams that populate the summary Data Model Objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66997e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66997e64 ">To configure data streams:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66997e64 ">Data Cloud Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Complete this task only if you're using external data from a source outside Salesforce in your summaries.

1. [Turn on Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US).
2. Configure a data stream for each Data Model Object used by the summary data graphs.
    1. For the Member & Patient Summary data graph, configure data streams for these DMOs.
        
        - [Account](https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_dmos.htm&release=264.0.0&type=5)
        - [Individual](https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_dmos.htm&release=264.0.0&type=5)
        - [Claim](https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_dmos.htm&release=264.0.0&type=5)
        - [Case](https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_dmos.htm&release=264.0.0&type=5)
        - [Care Request](https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_dmos.htm&release=264.0.0&type=5)
    2. For the Provider & Facility Summary data graph, configure data streams for these DMOs.
        
        - [Account](https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_dmos.htm&release=264.0.0&type=5)
        - [Healthcare Facility](https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_dmos.htm&release=264.0.0&type=5)
        - [Case](https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_dmos.htm&release=264.0.0&type=5)
        - [Care Request](https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_dmos.htm&release=264.0.0&type=5)
        - [Healthcare Provider](https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_dmos.htm&release=264.0.0&type=5)
        - [Claim](https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_dmos.htm&release=264.0.0&type=5)
        - [Healthcare Provider NPI](https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_dmos.htm&release=264.0.0&type=5)

- **[Data Model Objects for Generative AI Summaries](https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_dmos.htm&release=264.0.0&type=5)**  
    Use these Data Model Object (DMO) field mappings when you configure data streams for the Member & Patient Summary and Provider & Facility Summary data graphs.

#### See Also

- [_Salesforce Help_: Data Streams](https://help.salesforce.com/s/articleView?id=data.c360_a_data_streams.htm&language=en_US)