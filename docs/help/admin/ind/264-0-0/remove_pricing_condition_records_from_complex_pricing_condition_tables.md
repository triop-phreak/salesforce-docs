---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5958f045a4144033d635cb6ed09217b8dcc60767af9baf813a9591b68c126916
title: Remove Complex Pricing Condition Records (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/remove_pricing_condition_records_from_complex_pricing_condition_tables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.remove_pricing_condition_records_from_complex_pricing_condition_tables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7669c62ccaf6e62c67989f27b7123a8cf2f484c7534bf75efce2bfd0162284a
description: Delete old pricing condition records with incorrect IDs from complex pricing condition tables. This step is required only if the you have a trial or an IDO org.
products:
  - Consumer Goods
release: "264"
---
# Remove Complex Pricing Condition Records (Enhanced Model)

Delete old pricing condition records with incorrect IDs from complex pricing condition tables. This step is required only if the you have a trial or an IDO org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, and
                <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54341e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54341e63 ">To remove pricing condition records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54341e63 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Log in to Salesforce Data Loader with your username and password.
2. Click **Export**.
3. Find and select the Salesforce object cgcloud\_dev\_\_CP\_Pricing\_Condition\_c.
4. In Choose a target for extraction, type extract.csv.![The Export window showing the selected Salesforce object and the target file for extraction.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/ExportSelectEntity.png)
5. Click **Browse** to select a location in your local drive and then click **Next**.
6. In Choose the query fields below, select **Id**.![The Export window showing the options to select the ID.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/SelectID.png)
7. Click **Finish** and then click **Yes**.
8. Click **OK**. The extract.csv file shows pricing condition tables.
9. In the Salesforce Data Loader home page, click **Delete**.
10. Find and select the Salesforce object cgcloud\_dev\_\_CP\_Pricing\_Condition\_c.
11. In Choose CSV file, click **Browse** and select the file **extract.csv**.![The Load Deletes window showing the selected Salesforce object and the target file.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/DeleteSelectFile.png)
12. Click **Next** and then click **OK**.
13. Click **Create or Edit a Map** to map the CSV column header with the Salesforce object field name.![The Load Deletes window showing the options to create or edit a map.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/CreateEditMap.png)
14. Map the ID, click **OK**, and then click **Next**.
15. Select a location on your local drive, click **Finish**, and then click **Yes**.
16. Click **OK**.
17. In the Data Loader home page, click **Export**.
18. Find and select the Salesforce object cgcloud\_dev\_\_CP\_Pricing\_Condition\_c.
19. In Choose a target for extraction, type extract1.csv.![The Export window showing the different target file for extraction.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/Extract1.png)
20. Click **Browse** to select a location on your local drive and then click **Next**.
21. In Choose the query fields below, select **Id**.
22. Click **Finish** and then click **Yes**.
23. Click **OK**. The extract1.csv file is empty.