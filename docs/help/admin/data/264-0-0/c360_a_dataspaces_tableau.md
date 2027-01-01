---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 934ba4b7a6dd26b82c7d4e854086a7206e850ef8fe2827746a2107730bf77f6a
title: Use Data 360 Data Spaces to Organize Data in Tableau
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_dataspaces_tableau.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_dataspaces_tableau.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28acf3592010bf3894402605fbff8213027ecbbb7a0df7b56b5b361b7cb5009d
description: Use data spaces to segregate your data, metadata, and processes into categories, such as brand, region, or department. Set up permissions so that users can see and work on data only in the context of their brand or region.
products:
  - Data 360
release: "264"
---
# Use Data 360 Data Spaces to Organize Data in Tableau

Use data spaces to segregate your data, metadata, and processes into categories, such as brand, region, or department. Set up permissions so that users can see and work on data only in the context of their brand or region.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Tableau Desktop, Tableau Prep, and Tableau Cloud</td></tr></tbody></table>

To access data spaces requires:

- The Salesforce Data Cloud connector to connect Tableau and Data 360
- Tableau version 2023.2 or Tableau Cloud

The Data Spaces available in Tableau are based on the OAuth login that is used to connect to the Data 360. For example, if a user John Doe is assigned to data space AMER in Data 360, then John Doe would see only Data Space AMER in the dropdown in Tableau UI. If you're using the Customer Data Platform connector to connect Tableau and Data 360 you see a default data space. A default data space includes all the data lake objects, data model objects, and calculated insights available in Data 360.

1. Log in to Tableau.
2. Select the Salesforce Data Cloud connector.
3. Authenticate with Data 360.
4. If you’re already logged in to Data 360, you’re automatically authenticated using the browser mode.
5. From the Data Space dropdown, select the applicable data space or choose the default data space.
    
    ![Data spaces in Tableau](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_tableau_dataspaces.png)

A list of tables that use the selected data space appears.

#### See Also

- [_Salesforce Help_: Data Spaces in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm&release=264.0.0&type=5 "A data space is a logical partition to organize your data for profile unification, insights, and marketing in Data 360. You can segregate your data, metadata, and processes into categories, such as brand, region, or department, and then enable users to see and work on data only in the context of their category. You can also merge and analyze data in data spaces.")