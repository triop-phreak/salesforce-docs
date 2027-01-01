---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 485a374bd0db10d796a53f61c18cf310bb679a77b43064d631485929b0cc8a4d
title: Export Your Query Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dat_queries_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dat_queries_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1766e7bd9b4bd0ae5926f9f6628b5f6521ea6ccfa37744cdac18b1371faa68b2
description: Download or export query results to S3, SFTP, Google Cloud Platform, Azure Blob, or email and define an ongoing schedule.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Export Your Query Results

Download or export query results to S3, SFTP, Google Cloud Platform, Azure Blob, or email and define an ongoing schedule.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Intelligence Reports Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37783e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37783e54 ">To Export Query Results:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37783e54 ">Create &amp; Edit</td>

          </tr>
        </tbody>
      </table>

1. On the **Queries** tab, create a query or select a saved one.
2. Run the query.
3. To download the query results locally, select **Download**. Only the first 20,000 rows are downloaded.
4. To export all the data, click **Export To** and select the format.
5. To export on a scheduled basis, click **Scheduled Export**. The options change according to the format you select. After you set the delivery method and enter your credentials, set the frequency. For example, set daily to export the results on a daily basis.
6. Save your work.

After you save, to view your execution history, go to **Options** and then select **Export History**.

#### See Also

- [Query Export Options](https://help.salesforce.com/s/articleView?id=mktg.mc_dat_queries_export.htm&release=264.0.0&type=5 "After you create and run your queries, you can download the results locally, export, and schedule an export for your results.")