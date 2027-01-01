---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44acb10cf3172d1500bb36e519f0dd0a5735b3ba45a3113c53bac267490531c8
title: Apply a Data Load Mode to Your Data Stream
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_load_mode_apply.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_load_mode_apply.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a52c81046f8b2ff391bf011faebddd195ce7d02e2da2983ae8935ac10202845
description: Configure how new data updates the existing data in the data stream.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Apply a Data Load Mode to Your Data Stream

Configure how new data updates the existing data in the data stream.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29670e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29670e38 ">To specify a load mode:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29670e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. From the Connect & Mix tab, select **Data Streams**, and then select **Data Streams List**.
2. Create a data stream or edit one.
3. At the bottom of the Data Stream page, click **Advanced**.
4. Under Load Mode, select the mode.
    
    The default option is Replace.
    
    ![data\_load\_modes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_data_load_mode.png)
5. Save your work.