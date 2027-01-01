---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f456d3d3e631951582771554a702bcf8c9815b57158b10012d3e9606d9a1a5bc
title: Use TotalConnect to Pull Data 360 Data into Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_connect_api_cdp_totalconnect.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_connect_api_cdp_totalconnect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35ab700dfa4e210c6ed31e91065c56bfffad2ff0a0fbea811e76d794e288d85d
description: If you have Data 360 data and you want to bring it into Marketing Cloud Intelligence, you can use the TotalConnect connector. With this connector you can fetch up to 50,000 rows per query and run up to 1,000 queries per day. After you connect your data, a data stream is created and you can then get insights on your data.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Use TotalConnect to Pull Data 360 Data into Intelligence

If you have Data 360 data and you want to bring it into Marketing Cloud Intelligence, you can use the TotalConnect connector. With this connector you can fetch up to 50,000 rows per query and run up to 1,000 queries per day. After you connect your data, a data stream is created and you can then get insights on your data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34394e44">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34394e44 ">To create a TotalConnect data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34394e44 ">Admin</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note You must first set up access from Data 360 to Marketing Cloud Intelligence before you can connect your data. For more information, see [Set Up Access to Pull Data 360 Data](https://help.salesforce.com/s/articleView?id=mktg.dato_data_connect_cdp_prerequisites.htm&release=264.0.0&type=5 "Before you can pull in data from Data 360 into Marketing Cloud Intelligence, authenticate access between the apps.")

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note Make sure you have at least one data stream defined in Data 360 before connecting the two apps.

1. On the Connect & Mix tab, select **Data Streams**, and then select **Data Streams List**.
2. Click **Create New**.
3. In the Technical Vendor section, select **Salesforce Data Cloud**.
4. Enter your Data 360 username and password. You may also be prompted for a token, based on the security settings of your organization.
5. Write your SQL query.
    
    For example, `select * from ssot__Individual__dlm limit 2` queries two rows of all the columns in your data model object. Limiting the query to two rows gives quick results.
6. To view a summary of your query result, click **Evaluate**.
7. To confirm your credentials and verify your data, click **Validate**.
8. Click **Next** and preview your data. If you’re satisfied with the preview, click **Next**.
9. To create the data stream, click **Create**. 
    
    If you have mapping errors, a validation screen appears. To fix the errors, click **Show Issues**. You can also click **Advanced**. After you’ve resolved the mapping issues, click **Create** again.

You can now analyze your Data 360 data.

#### See Also

- [Use the Granular Data Center to Pull Data 360 Data into Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_connect_api_cdp_gdc.htm&release=264.0.0&type=5 "To analyze a lot of data, use the Granular Data Center connector to pull in your data. You can query up to 15 million rows at one time.")