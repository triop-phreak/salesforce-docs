---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ee5875fc9648ab087e9dc9bbf98bd20fda13e9b80426c6215aadc3f76776e78
title: Asset Service Prediction Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_asp_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_asp_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee1434849b7ae38ac035d3586fcf7e660ca44a7f55f381f60abd7b37457dabe5
description: Learn about the Asset Service Prediction limitations and considerations.
products:
  - Field Service
release: "264"
---
# Asset Service Prediction Considerations

Learn about the Asset Service Prediction limitations and considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Connected Assets with Field Service and Operations enabled.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To purchase the Connected Assets add-on license, contact your Salesforce account executive.</td></tr></tbody></table>

## Prerequisites

To set up your AI model, you must have Data 360 and Service Cloud enabled within the same Salesforce org. The standalone [Data Cloud One](https://help.salesforce.com/s/articleView?id=data.c360_a_connect_salesforce_orgs.htm&type=5&language=en_US) edition isn't supported.

## Data Requirements and Formatting

- **Repair Data Source**: The model is designed to use work orders as the primary source of repair information.
- **Repair Types**: For the model to work correctly, use standardized repair types.
    - Use a defined list of categories, such as Screen Replacement or Battery Malfunction, instead of allowing free-text entries.
    - Each AI model supports a maximum of 200 unique repair types. If you require more repair types, create and train additional models.
- **External Data:** If you store repair data in external systems, ensure it references the original work order or repair record in your CRM.
- **Sufficient Data Columns:** The model requires a minimum of three columns with data for training. Although it's configured to select eight columns by default, empty columns are automatically dropped.

## Model Training & Maintenance

- **Duplicate Entries:** It's normal to see duplicate primary key values in the data after it has been transformed. This doesn't affect the quality or accuracy of your model.
- **Troubleshooting Failures:** If the model fails because of bad data, you can fix it by reviewing the Asset Service Action Data Lake Object. Use it to filter out problematic entries or adjust the data fields as needed.
- **Optional—For Fresher Predictions:** To get predictions based on the most recent information, schedule your data preparation tasks to run more often than your model's scoring schedule.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note To customize access to Data 360 objects used by Asset Service Prediction, grant object access according to your chosen Data Governance policy. If you have more than one data space, you must grant access to objects in each data space. Object names in non-default data spaces follow the convention of <DataSpace Prefix>\_<Object Name>. For help, see [Assign Data Access](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_access.htm&language=en_US).