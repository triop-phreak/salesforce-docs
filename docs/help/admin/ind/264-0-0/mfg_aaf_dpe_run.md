---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c84c763816a9be6a084d8f117a492731e5f9c93092a2788bc602d5fc27415c61
title: Run Data Processing Engine Definitions for Advanced Account Forecasting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_aaf_dpe_run.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_dpe_run.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5499495015d296bb5f93a7cd48bb7b6a4e498f5e85d1b112452a10964fe0001a
description: Run a data processing engine (DPE) definition for Advanced Account Forecasting from the definition’s builder. Specify the input variables that are used for the run, such as forecast set ID. After you run the definition, the results are written back to the writeback objects in the definition, such as Advanced Account Forecast Fact.
products:
  - Manufacturing
release: "264"
---
# Run Data Processing Engine Definitions for Advanced Account Forecasting

Run a data processing engine (DPE) definition for Advanced Account Forecasting from the definition’s builder. Specify the input variables that are used for the run, such as forecast set ID. After you run the definition, the results are written back to the writeback objects in the definition, such as Advanced Account Forecast Fact.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89912e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89912e74 ">To use the Developer Console:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89912e74 "><a name="mfg_aaf_dpe_run__ul_nll_ccm_vbc"><!-- --></a>
              <ul id="mfg_aaf_dpe_run__ul_nll_ccm_vbc">
                <li>API Enabled</li>

                <li>View All Data</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89912e74 ">To use code search and run SOQL or SOSL on the query tab:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89912e74 ">API Enabled</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89912e74 ">To open a Data Processing Engine definition: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89912e74 "><a name="mfg_aaf_dpe_run__ul_epw_1km_vbc"><!-- --></a>
              <ul id="mfg_aaf_dpe_run__ul_epw_1km_vbc">
                <li>Customize Application</li>

                <li>Modify All Data</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89912e74 ">To run a Data Processing Engine definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89912e74 "><a name="mfg_aaf_dpe_run__ul_i5h_dcm_vbc"><!-- --></a>
              <ul id="mfg_aaf_dpe_run__ul_i5h_dcm_vbc">
                <li>Customize Application user permission</li>

                <li>Modify All Data user permission</li>

                <li>Data Pipelines Base User permission set</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. Get the advanced account forecast set ID for the Forecast Set Id input variable in the data processing engine definition.
    1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/setup_icon.png), and click **Developer Console**.
    2. Open the Query Editor panel.
    3. To get the Advanced Account Forecast Set ID, enter a SOQL query that fetches the ID value of a AdvAccountForecastSet record.
        
        For example, to get the ID of a forecast set with the name as Account Hierarchy Forecast Set, enter this query.
        
        `SELECT Id  FROM AdvAccountForecastSet  WHERE ForecastSetName = 'Account Hierarchy Forecast Set'`
        
        To learn about the fields in the AdvAccountForecastSet object that you can use in the SOQL query, see [AdvAccountForecastSet](https://developer.salesforce.com/docs/atlas.en-us.mfg_api_devguide.meta/mfg_api_devguide/sforce_api_objects_advaccountforecastset.htm). To learn about SOQL queries, see [Salesforce Object Query Language (SOQL)](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql.htm).
    4. Click **Execute**.
    5. Note the ID of the forecast set.
        
        You need the forecast set ID when you run the data processing engine definition.
2. Get the values for other input variables in the data processing engine definition by using the Query Editor in the Developer Console. You can also get the ID of a record by opening the record. At the end of the URL for that record, you can get the 18-character record ID. Note the input variable values.
    
    You need these values when you run the data processing engine definition.
3. Run the data processing engine definition.
    1. From Setup, in the Quick Find box, enter Data Processing Engine, and then select **Data Processing Engine**.
    2. Open an active definition that you want to run.
    3. Click **Run Definition**.
    4. Click **Next**.
    5. Specify the input variable values.
    6. Click **Next**.
    7. If necessary, select **Show output record count for nodes**, and select the nodes for which you need to show the count of the output record.
    8. Click **Run Definition**.