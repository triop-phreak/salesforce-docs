---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b25d8e1a4438027b195f0eda1366406cc4b505f94cb847d674aa09ea7c6149d6
title: View How Your Data Is Mapped in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_mapping_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_mapping_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8cb3084298e760a30d78dd90396d746d3930cc559c641e99afd770767228942f
description: On the mapping page, you can see all the fields that were mapped and unmapped in your data stream.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# View How Your Data Is Mapped in Marketing Cloud Intelligence

On the mapping page, you can see all the fields that were mapped and unmapped in your data stream.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32063e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32063e38 ">To map source fields to Marketing Cloud Intelligence fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32063e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. Create a data stream or edit an existing one.
2. At the bottom of the Data Stream page, click **Map to Model**.

![View mapping model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/data_mapping_view.png)

The Mapping page shows the source fields in the external data (1) and the Marketing Cloud Intelligence data model fields available for mapping (2). These fields are based on the data stream type, which is assigned automatically after you upload your data. The data steam type determines which dimensions and measurements are available for mapping. You can see all the connections made between the external source and an Intelligence field (3). New fields only display in TotalConnect data streams.

- Fields in orange represent new fields that were found when your data stream was processed.
- To view a field’s original name and the date that it was added, hover over the name. For example, if the field was added 3 weeks ago, you can reprocess data only for the past 3 weeks.
- If you’re working with an API data stream connected to more than one data stream type, toggle between the mapping to view or modify it.