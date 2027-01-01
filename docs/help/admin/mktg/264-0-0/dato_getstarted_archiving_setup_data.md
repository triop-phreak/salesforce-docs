---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19bb79da2d06133ad5087e6a4745cff7c6354899b12981322dc1d71bf843ba8d
title: Include Archived Data in a Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_getstarted_archiving_setup_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_archiving_setup_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0158d751cb9fe224f60c4a9c36b6502acb373def1ddb54c7e47040081cf1a6c
description: If you’re an Admin, you can run reports to retrieve archived data.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Include Archived Data in a Report

If you’re an Admin, you can run reports to retrieve archived data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note The archiving feature is a premium feature available for purchase.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d13239e41">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d13239e41 ">To edit account settings </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13239e41 ">Admin</td>

          </tr>
        </tbody>
      </table>

You can create reports that query archived data, but they’re limited to a certain number of queries per day. (A query is equivalent to one sheet in reports). Make sure that reports can query archived data. Select **Include Archived Data in Report** when setting up the report.

1. On the **Analyze & Act** tab, select **Reports**.
2. Click **Add New**.
3. Create a report.
4. Expand **Configuration**, and select **Include Archived Data in Report**.
    
    Each report sheet processed is counted against the daily limit of reports containing archived data.