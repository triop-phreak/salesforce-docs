---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 982493750f889fe88cc9ea91980df98c39e70d61e646bf84259e20a6b252b5c5
title: Create Report Metadata
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_add_report_metadata.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_add_report_metadata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d36ecfaa6de7873596c38147e41d7947c61f7aef9af6383f72fe3f84d82b5614
description: Report metadata is a configuration JSON that controls the behavior of the report. Configure report metadata to define how data is filtered, aggregated, and shown in a report.
products:
  - Consumer Goods
release: "264"
---
# Create Report Metadata

Report metadata is a configuration JSON that controls the behavior of the report. Configure report metadata to define how data is filtered, aggregated, and shown in a report.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Einstein 1</strong>, and <strong>Agentforce 1</strong> Editions with Consumer Goods Cloud Trade Promotion Management and Data 360</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14404e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14404e74 ">To configure a report metadata:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14404e74 ">CGCloud Real-Time Reporting Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, enter **RTR**, and then select **RTR Report Configurations**.
2. Click **New**.
3. Enter the name of the configuration.
4. For Usage, select **Data 360 Promotion Measures Export** or **Data 360 Account Measures Export**.
5. Select the sales organization that the report is created for.
6. Save your changes.
7. Enter a JSON configuration, and then click **Save**.
    
    Data 360 Promotion Measures Export (datacloudpromotionmeasuresmeta) JSON:
    
    - **object:** The name of the object: promotionmeasures.
    - **measurecodes:** The writeback KPI measure codes to export to Data 360.
    - **datefrom:**:The export includes promotions that start on or after this date.
    
           
    
    ```
    
                     {
                       "measurecodes": [
                         "VOLU",
                         "PRIC",
                         "MONE",
                         "NONE",
                         "TMON"
                       ],
                       "datefrom": "2025-01-01",
                       "object": "promotionmeasures"
                     }
                 
    ```
    
          
    
    Data 360 Account Measures Export (datacloudaccountplanmeasuresmeta) JSON:
    
    - **object:** The name of the object: accountplanmeasures.
    - **measurecodes:** The writeback KPI measure codes to export to Data 360.
    - **datefrom:** The export includes account plans that start on or after this date.
    
           
    
    ```
    
                       {
                         "measurecodes": [
                           "APVO",
                           "APPR"
                         ],
                         "datefrom": "2024-01-01",
                         "object": "accountplanmeasures"
                       }
                   
    ```