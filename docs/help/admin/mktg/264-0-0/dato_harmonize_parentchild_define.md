---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ce8295bbe34673eb866ee176f42126bf1eee0eb58ce9a581195587149242136
title: Define a Parent Data Stream
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_harmonize_parentchild_define.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_harmonize_parentchild_define.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67bd19c2c04163a1be5f41a77332ae2e59d1011196574e453a931e01272e61f4
description: Define a parent data stream to determine a connection between two data streams using a shared entity.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Define a Parent Data Stream

Define a parent data stream to determine a connection between two data streams using a shared entity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7680e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7680e38 ">To define a parent data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7680e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. On the **Connect & Mix** tab, click **Data Streams** and then **Data Streams list**.
2. Select the data stream you’re assigning as a parent data stream and click **Edit**.
3. Scroll down to **Parent Child settings**.
4. From the **Parent Data Stream** dropdown list, select the data stream to set as the parent data stream.
5. To view the streams in the parent-child data pool, click **View All**.
6. In the **Data Updates Permissions** section, determine how your data stream feeds the parent-child dimensional pool with these options:
    
    ![Data updates permissions attributes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_parentchild_atts.png)
    
    **Update Attributes** (1) - Updates existing mapped attributes in the parent-child data pool every time the data stream is ingested.
    
    **Inherit Attributes and Hierarchy** (2) - Prevents existing attributes and hierarchies from being updated.
    
    **Update Attributes and Hierarchy** (3) - Updates existing mapped attributes and the media buy, campaign, or site hierarchy in the parent-child data pool at every data ingestion.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note Selecting this option enables the **Override Media Buy Hierarchy** option in the **More Options** section and can’t be disabled.
7. Save your changes.
8. To apply the changes, the child data stream must be reprocessed. Recreating your data can have major effects on the data. For more information see [Re-Process, Re-Run and Re-Create](https://help.salesforce.com/s/articleView?id=mktg.dato_data_manage_changes_re.htm&language=en_US).
9. Select how to reprocess the data, and then click **Recreate**.