---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11ffdff8d6b7cc39f1a7237a54db0eb8f554b631826bc20f4fcf9722e330dd52
title: Create a Building Energy Intensity Record Using BEI Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_bei_using_bei_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_bei_using_bei_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 915a7e41ca28da4956bd1d29bd10c37a9709fb6a515f3f43bf91b19b164fc749
description: BEI Builder calculates an average of energy intensity values across most of the fuels within the energy use records according to the filter criteria, such as the reporting date range, building size category, building asset type, and general location of your buildings.
products:
  - Net Zero
release: "264"
---
# Create a Building Energy Intensity Record Using BEI Builder

BEI Builder calculates an average of energy intensity values across most of the fuels within the energy use records according to the filter criteria, such as the reporting date range, building size category, building asset type, and general location of your buildings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Each energy intensity calculation by fuel type uses the occupied building floor area to ensure that known energy use records are matched to the occupied space in which the energy was consumed. For more information, see the [Net Zero Cloud Calculations](https://developer.salesforce.com/docs/atlas.en-us.netzero_cloud_dev_guide.meta/netzero_cloud_dev_guide/netzero_cloud_calculations.htm) documentation. We recommend using BEI Builder to create building energy intensity records in Net Zero Cloud.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_important.png)

Important Ensure that the building energy intensity record type is mapped to the picklist value in the corresponding configuration object. See [Set Up Record Types for Net Zero Cloud](https://help.salesforce.com/articleView?id=ind.netzero_setup_record_types.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note If you don't have at least one building size category defined, BEI Builder prompts you. For more information about creating a building size category record, see [Create a Building Size Category Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_building_size_category.htm&release=264.0.0&type=5 "Building size categories provide ranges for the total building floor sizes across your stationary assets. BEI Builder uses the total building floor area to group your buildings into similar size categories. Before you create a building energy intensity record or use BEI Builder, ensure that you create at least one building size category record.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note Ensure that your Salesforce admin has made a copy of the Calculate Building Energy Intensity data processing engine job template and activated it before running the data processing engine job. The out-of-the-box Calculate Building Energy Intensity data processing engine job template can't be run because it isn’t active. For more information, see [Copy and Activate Net Zero Cloud Data Processing Engine Templates](https://help.salesforce.com/articleView?id=ind.netzero_setup_copy_activate_data_processing_engine_templates.htm&language=en_US). Use the Net Zero Configurations to associate the cloned active job for BEI calculations. For more information, see [Enable Net Zero Cloud Automation](https://help.salesforce.com/articleView?id=ind.netzero_setup_enable_automation.htm&language=en_US).

To create a building energy intensity record using BEI Builder

1. Select BEI Builder.
2. Select a record type, if necessary, and then click **Next**.
3. Enter a record name for your building energy intensity record.
    
    Use a name that’s memorable and easily identifiable because later you relate the name to your carbon footprint records through a lookup field.
4. Select the averaging window start and end dates.
    
    Ensure that the end date occurs after the start date. The end date isn’t mandatory.
5. Select the building size category record for the stationary asset.
6. Select the type of stationary asset for which the building energy intensity is calculated.
7. Select either the business region or the country.
8. If you want to include energy use records that are created through the data gap filling process, select **System Generated Energy Use Records Included**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note We recommend averaging building energy intensity values across energy use records that have known energy values and haven’t been estimated using data gap filling. Averaging across energy use records that include records created in the data gap filling process can cause inaccurate intensity average calculations.
9. Click **Create**.

BEI Builder creates a building energy intensity record and runs the Calculate Building Energy Intensity data processing engine job to calculate the building energy intensity for commercial buildings by filtering energy use records based on the selected criteria. For more information about data processing engine templates, see [Learn About Net Zero Cloud Data Processing Engine Templates](https://help.salesforce.com/articleView?id=ind.netzero_setup_learn_about_net_zero_cloud_data_processing_engine_templates.htm&language=en_US).

The time taken for calculating the values depends on the volume of data. You are notified when the process is completed. Your Salesforce admin can track the data processing engine job’s progress in Monitor Workflow Services. For more information about monitoring your running data processing engine jobs, see [Monitor Your Batch Jobs](https://help.salesforce.com/s/articleView?id=ind.task_monitor_batches.htm&language=en_US).

The BEI Builder shows a list of your completed building energy intensity records. This list only shows your building energy intensity records and not the regional building energy intensity records.

To clear your selections from the BEI Builder and start over, click **Clear**.