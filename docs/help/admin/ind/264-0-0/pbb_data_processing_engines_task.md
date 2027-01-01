---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63133f5d0da52d425d9ca86d3039c34923df551c2a6ddc92f40ffa5402d46694
title: Calculate Component Forecasts with Data Processing Engine Templates for Program Based Business
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pbb_data_processing_engines_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pbb_data_processing_engines_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f504ea8cfb5283da9f229af10f091cd63c074afd9b535f5e786f0296f27ab2fe
description: Program Based Business uses Data Processing Engines to generate component forecasts. You can customize jobs, generate or recalculate data, or schedule the Data Processing Engine job to run during rollover at the end of a period.
products:
  - Manufacturing
release: "264"
---
# Calculate Component Forecasts with Data Processing Engine Templates for Program Based Business

Program Based Business uses Data Processing Engines to generate component forecasts. You can customize jobs, generate or recalculate data, or schedule the Data Processing Engine job to run during rollover at the end of a period.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85794e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85794e69 ">To create forecast sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85794e69 ">Manufacturing Advanced Account Forecast permission set</td>

          </tr>
        </tbody>
      </table>

These data processing engine job templates are provided with Program Based Business.

  
| Data Processing Engine Job | Purpose | Result |
| --- | --- | --- |
| Generate Program Component Forecast | Generates component forecasts for a given manufacturing program. | \- |
| Regenerate Program Component Forecast | Regenerates the component forecasts for a given manufacturing program. Use this job when you make any changes to the frequency, dimensions, or start period in the forecast set for component forecasts. | Expires the existing forecast data and then regenerates forecasts for the given manufacturing program. |
| Recalculate Program Component Forecast | Recalculates the component forecasts for a given manufacturing program. Use this job when you add or remove components, or make any changes to product related materials. | \- |
| Rollover Program Component Forecast | Generates component forecasts for new periods during rollover for a given manufacturing program and then invalidates the forecast for the oldest period. | Generates component forecasts for new periods during rollover. |

To use an out-of-the-box Data Processing Engine template:

1. Ensure that Data Pipelines is enabled. For information on how to enable Data Pipelines, see [Enable Features for Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_enable_features.htm&type=5&language=en_US).
2. From Setup, in the Quick Find box, enter Data Processing Engine, and then select **Data Processing Engine**.
    
    ![DPE templates with Program Based Business](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/238_pbb_dpe_templates.png)
3. Open an out-of-the-box Data Processing Engine definition.
    
    Data Processing Engines with the Program Based Business process type can be used for generating manufacturing program component forecasts and are available for selection when generating component forecasts.
    
    ![Clone DPE template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/238_pbb_dpe_template_clone.png)
4. Click **Save As**.
5. Enter a name and description for the Data Processing Engine. Retain the same API name and process type, and then click **Activate**.
    
    ![Activate a DPE definition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/238_pbb_dpe_activate.png)
    
    Make sure that the source objects used in the job are available in the org. Also, ensure that the required Setup objects are enabled. For example, from Setup in Order Settings, the Order object must be enabled. You must have read and create permissions on the objects.
    
    The Data Processing Engine definition is now ready to be run by a custom flow.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_important.png)
    
    Important
    
    - When you run a Data Processing Engine definition, ensure that the parameters—Manufacturing Program Id, Program Component Template Item Name and Program Variant Template Item Name—are correctly mapped to the template associated with the manufacturing program. Incorrect mappings can lead to errors in the generated manufacturing program component forecasts.
    - The out-of-the-box Data Processing Engine templates for Program Based Business work only for manufacturing programs in Active status.
    - To calculate the forecasted revenue for components, ensure that the pricebook contains the prices of all the components that you plan to sell. The forecasted revenue for a component is calculated during a Data Processing Engine run by multiplying the price of the component with the forecasted quantity. The price of the component is derived from the pricebook for product components.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note
    
    When you run a Data Processing Engine definition, the job status is shown as completed in Monitor Workflow Services, even when records fail due to batch job failures, database space constraints, or writeback issues. The failed records are shown on the Tasks tab for a job run. To view the details of failed records, use this request with the batch job ID using an API tool such as Postman.
    
    ```
    /services/data/v53.0/jobs/ingest/<job ID>/failedResults/
    ```
    
    Where, v53.0 is the API version.