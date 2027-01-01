---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cc56a8fcecc134a67ab5439b5935b0eec44e0eb27dc5833fa62b3c3a7432d9c
title: Load Data to a Source Data Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_etl_marketing_cloud_source_data_extension_load.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_marketing_cloud_source_data_extension_load.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82078a516233b85b59697405d287073a2ff4631f07a84c8fed73a6be822968c5
description: Use a SQL query to retrieve data from other data extensions and standard views of Marketing Cloud Engagement, transform the data to the required format, and save it to the source data extension.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Load Data to a Source Data Extension

Use a SQL query to retrieve data from other data extensions and standard views of Marketing Cloud Engagement, transform the data to the required format, and save it to the source data extension.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32218e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32218e38 ">To load data to a source data extension:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32218e38 ">A role with Administrator permissions</td>

          </tr>
        </tbody>
      </table>

The following steps describe the process using a SQL query, but you can use another method.

1. From the main navigation in Engagement, select **Journey Builder** | **Automation Studio**.
2. Click the **Activities** tab.
3. Click **Create Activity**.
4. Prepare your SQL Query Activity similar to the SQL Query Example in the Examples section.
5. **Extract date fields:** Format dates in the ISO 8601 format, such as the format function: `FORMAT(YOUR_DATE_COLUMN, 'yyyy-MM-ddTHH:mm:ssZ')`
    
    Timezone offsets aren’t supported.
6. **Extract Boolean fields:** Use “TRUE” or “FALSE” for boolean values. By default, Engagement exports boolean values as “1” or “0”. To convert a Boolean value to the right format use: `IIF(YOUR_BOOLEAN_COLUMN = 1, 'TRUE', 'FALSE')`
7. Continue configuring the SQL Query Activity. Select your source data extension and use the **Overwrite** method for faster processing.
8. To ensure that everything works as expected and the query populates your source data extension, manually run your SQL query.
9. To complete the integration process, perform the steps in [Define a Personalization ETL Data Feed Automation](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_marketing_cloud_load_automated.htm&release=264.0.0&type=5 "In Automation Studio, configure an automation process to load CSV export files from Marketing Cloud Engagement data extensions to Personalization, and encode them using UTF-8.").

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_example.png)

Example

**SQL Query Example**

```sql
select
Lower(SubscriberKey) as "attribute:sfmcContactKey",
FirstName as "attribute:name",
Email_Address as "attribute:emailAddress",
Number_Of_Visits as "attribute:visitNumber",

IIF(Known_Subscriber = 1, 'TRUE', 'FALSE') as "attribute:isLoggedIn",
FORMAT(Registration_Date, 'yyyy-MM-ddTHH:mm:ssZ') as "attribute:firstVisitDate"
from
ContactMaster
```