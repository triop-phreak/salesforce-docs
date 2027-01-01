---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d7c407cf9705e30a5c723319685358f304c21ea1567dd344b8cc6c9d194769e
title: Set Up Trade Promotion Effectiveness Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_tpe_tab_next_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_tpe_tab_next_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e643c566a660ae635f4f2830c0f8806b5e07ed69f271856eb01dc417698e10f
description: Install the Trade Promotion Management Analytics app, a Tableau Next Intelligent app, to get prebuilt analytics, insights, and dashboards for promotion effectiveness analysis.
products:
  - Consumer Goods
release: "264"
---
# Set Up Trade Promotion Effectiveness Analytics

Install the Trade Promotion Management Analytics app, a Tableau Next Intelligent app, to get prebuilt analytics, insights, and dashboards for promotion effectiveness analysis.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited Editions</strong> where Trade Promotion Management and Data 360 is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d19799e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19799e71 ">
              <p>To install the Trade Promotion Management Analytics app </p>
              <p style="margin-bottom:0;">(Permission Sets can be
                added during setup):</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19799e71 ">
              <p>Data Cloud Architect</p>
              <p>AND</p>
              <p>TPM Admin or equivalent permission
                set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Tableau Next Admin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19799e71 ">To use Trade Promotion Management Analytics App Assets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19799e71 ">
              <p>Data Cloud User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Tableau Next Limited Consumer</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Data Cloud User and Tableau Next Limited Consumer is just one supported combination for using the app. For a complete list of supported license and permission set combinations, see [Supported License and Permission Set Combinations](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&type=5&language=en_US).

Install the Trade Promotion Management Analytics app to access prebuilt analytics, insights, and dashboards for data-driven promotion effectiveness analysis by using the Extended Trade Promotion Management Analytics semantic data model.

The Trade Promotion Management Analytics app is a Salesforce Tableau Next Intelligent app.

1. Set up the prerequisites.
    1. Enable Tableau Next. For more information, see [Enable Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_tableau.htm&type=5&language=en_US).
    2. Verify that the Salesforce Standard Data Model SSOT package is installed. For more information, see [View Installed Package Details](https://help.salesforce.com/s/articleView?id=xcloud.distribution_package_detail.htm&type=5&language=en_US).
    3. [Install the C360 Semantic Data Model](https://help.salesforce.com/s/articleView?id=sales.sales_insights_install_c360sdm.htm&type=5&language=en_US).
    4. Install the TPM Data Accrual Kit with Data Model Object (DMO) mappings. The kit provides the required CRM data streams, TPM Data Connector data streams, and data transforms for Trade Promotion Effectiveness analytics. See [Install the TPM Accrual Data Kit with Mappings](https://help.salesforce.com/s/articleView?id=ind.tpm_tpe_tab_next_accrual_data_kit_install.htm&release=264.0.0&type=5 "Deploy the TPM Accrual Kit with Data Model Object mappings to connect your Trade Promotion Management data to Data 360.").
2. From Setup, in the Quick Find box, enter and select **Trade Promotion Management Settings**.
3. Click **Start** to install the Trade Promotion Effectiveness Analytics app and follow the installation wizard.
4. To verify the installation, enter and select **App Hub** in the Quick Find box. A Success status confirms that the installation completed successfully. For more information about monitoring intelligent apps, see [Monitor Intelligent Apps](https://help.salesforce.com/s/articleView?id=analytics.monitor_intell_apps.htm&type=5&language=en_US).
5. Configure the data connections to import promotion measures and business periods into Data 360.
    1. Follow the instructions in [Integrate Trade Promotion Management Data with Data 360 for Enhanced Insights](https://help.salesforce.com/s/articleView?id=ind.tpm_integrate_tpm_data_with_data_cloud.htm&release=264.0.0&type=5 "Centralize Trade Promotion Management writeback KPIs in Data 360 to analyze them alongside other business data and build reports and dashboards without manual CSV exports.") to set up the promotion measures. Skip the step to create a data stream because the data kit installation adds the promotion measures stream automatically. You only need to verify that the stream is present in your org. To see data for prebuilt measures, add the prebuilt measures to the RTR report. For lists of available prebuilt measures, see [Promotion Analysis Dashboard](https://help.salesforce.com/s/articleView?id=ind.tpm_tpe_tab_next_promotion_analysis_dashboard.htm&release=264.0.0&type=5 "Analyze promotion-level performance to identify the top and bottom-performing promotions, products, and product categories. Use these insights to develop effective promotions during planning and track progress during execution.") and [Tactic Analysis Dashboard](https://help.salesforce.com/s/articleView?id=ind.tpm_tpe_tab_next_tactic_analysis_dashboard.htm&release=264.0.0&type=5 "Analyze tactic-level performance across multiple promotions to identify the most effective tactic types. Use these insights to compare spend effectiveness and optimize tactic selection for future promotions.").
    2. Run the provided Apex snippet in your org. This code brings the business periods from the processing service to the TpmBusinessPeriod TPM Data Connector data stream on Data 360.
        
        ```java
        List<String> dataSourceList = new List<String>();
        	Map<String, String> params = new Map<String, String>();
        	cgcloud.OffPlatformCalloutResponse response;
        	Map<String, Object> data = new Map<String, Object>();
        	data.put('salesorg', '*');
        	data.put('object', 'tpmbusinessperiod');
        	String requestBodyContent = JSON.serialize(data, true);
        	cgcloud.OffPlatformCallout request = new cgcloud.OffPlatformCallout('SCHEDULE_RTR_EXPORT', '0001'); // example '0001'response = request.execute(cgcloud.TransactionHandler.getTransactionIdentifier(), params, requestBodyContent);
        	System.debug('execution information:' + response);
        ```
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
        
        Note
        
        - Run this snippet every time you make changes to business periods, such as extending your custom calendar.
        - You can schedule this snippet to run automatically by using Apex if you know your custom calendar extension schedule in advance.
        - Always use \* as the salesorg value in the request body. The endpoint exports business periods for all sales organizations.
    3. Run the **TPM\_PROMOTION\_MEASURE** data transform in full mode (run all data). This transform converts period data from columns in the promotionmeasures stream into rows, and writes the data into the promotion product measure and promotion offer product measure output Data Lake Objects (DLOs). These output DLOs map to the respective Data Model Objects (DMOs) used in the Trade Promotion Management Analytics Semantic Data Model (SDM).
    4. **Optional:** To automate this process based on your business requirements, schedule the transform using the [Schedule Data Transform](https://help.salesforce.com/s/articleView?id=analytics.tua_data_transform_schedule.htm&type=5&language=en_US). feature.

- **[Install the TPM Accrual Data Kit with Mappings](https://help.salesforce.com/s/articleView?id=ind.tpm_tpe_tab_next_accrual_data_kit_install.htm&release=264.0.0&type=5)**  
    Deploy the TPM Accrual Kit with Data Model Object mappings to connect your Trade Promotion Management data to Data 360.