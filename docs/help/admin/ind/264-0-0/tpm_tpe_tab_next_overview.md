---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf0226248261b426c247f9542ee85bd2c52b7045f81570c9417afc4a72ab3f31
title: Trade Promotion Effectiveness Analytics with Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_tpe_tab_next_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_tpe_tab_next_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17458a8a66051f6f6ba49e5f78624c054200a731d66ea866fbc7871b163a9f7a
description: Trade Promotion Effectiveness Analytics with Tableau Next uses a unified semantic data model in Data 360 to compare planned versus actual promotion KPIs, helping Key Account Managers, Finance, and Sales optimize future promotion planning.
products:
  - Consumer Goods
release: "264"
---
# Trade Promotion Effectiveness Analytics with Tableau Next

Trade Promotion Effectiveness Analytics with Tableau Next uses a unified semantic data model in Data 360 to compare planned versus actual promotion KPIs, helping Key Account Managers, Finance, and Sales optimize future promotion planning.

### Required Editions

Analyze promotion performance, evaluate trade spend effectiveness, and make data-driven decisions for future promotions with comprehensive dashboards powered by Tableau Next.

Built on Data 360, the dashboards consolidate all promotion data and KPIs from processing services into a unified semantic data model.

This semantic data model serves as a single source of truth for analytics. Compare planned versus actual KPIs to identify top and bottom-performing promotions, tactics, and products across your trade spend.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in:
              <strong class="uicontrol">Enterprise</strong>, <strong class="uicontrol">Performance</strong>, and
              <strong class="uicontrol">Unlimited Editions</strong> where Trade Promotion Management and
              Data 360 is enabled
            </p>
          </td>

        </tr>
      </tbody>
    </table>

## Limitations

- The Trade Promotion Effectiveness (TPE) dashboards don’t consider Bill of Materials (BOM) components.
- Standard measures use sum-based aggregation across time periods and products. They support only Money and Volume KPIs.
- The standard Semantic Data Model (SDM) supports promotion-level and tactic-level KPIs. To report on account-level KPIs, extend the SDM with data from the accountmeasures Data Lake Object (DLO) included in TPM Data Connectors.
- The dashboards support only the default data space in Data 360.
- The dashboards support only promotions associated with a single account. They don’t support promotions associated with an account set.

Trade Promotion Effectiveness helps you analyze completed and ongoing promotions to understand what worked and what didn't. The analytics app uses the Extended Trade Promotion Analytics semantic data model in Data 360 to bring together promotion data, account information, product details, and KPI measures. Use this unified data foundation to compare actual performance against planned targets as data updates daily or weekly, and extend the data model for custom analytics. Key Account Managers, Finance Managers, and Sales teams can use these insights to optimize future promotion planning and increase profits.

- **[Trade Promotion Effectiveness Semantic Data Model](https://help.salesforce.com/s/articleView?id=ind.tpm_tpe_tab_next_semantic_data_model.htm&release=264.0.0&type=5)**  
    The Trade Promotion Effectiveness (TPE) Analytics app installs a semantic data model (SDM) on top of the Customer 360 (C360) base model. The SDM uses Consumer Goods-specific Data Model Objects (DMOs) and adds calculated measures that help you dynamically analyze trade promotion performance. The model powers the Promotion Analysis and Tactic Analysis dashboards.
- **[Set Up Trade Promotion Effectiveness Analytics](https://help.salesforce.com/s/articleView?id=ind.tpm_tpe_tab_next_setup.htm&release=264.0.0&type=5)**  
    Install the Trade Promotion Management Analytics app, a Tableau Next Intelligent app, to get prebuilt analytics, insights, and dashboards for promotion effectiveness analysis.
- **[Trade Promotion Effectiveness Analytics Dashboards](https://help.salesforce.com/s/articleView?id=ind.tpe_tpm_tab_next_analytics_dashboard.htm&release=264.0.0&type=5)**  
    Trade Promotion Effectiveness Analytics provides Promotion Analysis and Tactic Analysis dashboards built on a semantic data model in Data 360, with an extended model you can customize with your own parameters and measures.