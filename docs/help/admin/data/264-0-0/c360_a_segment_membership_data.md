---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa49d3377abe2db155405f09005899dd80b71664967252d3194a242ab33b43ea
title: Segment Membership Data Model Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_segment_membership_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_segment_membership_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05fd7e5484b12cde842de38311bfc4aafd987b3828e723cf920a07dbe9e0edc4
description: Each time you publish a segment, a data model object (DMO) is created or updated to store segment membership information. To identify who's included in a segment, use the Segment Membership DMO (type Segment_Membership). If there are no dependencies on the DMO, you can delete segment membership DMOs manually.
products:
  - Data 360
release: "264"
---
# Segment Membership Data Model Object

Each time you publish a segment, a data model object (DMO) is created or updated to store segment membership information. To identify who's included in a segment, use the Segment Membership DMO (type Segment\_Membership). If there are no dependencies on the DMO, you can delete segment membership DMOs manually.

Each object that you build a segment on has a set of membership DMOs across all segments using it. The latest segment membership shows the profile IDs included in the latest segment publish. The history segment membership shows the profile IDs included in the previous segment publish from the last 30 days. When a publish starts and a segment member no longer satisfies the segment criteria, the member is removed from the segment membership table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69957e38">Object Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69957e41">API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69957e44">Category</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69957e38 ">Objectname - Latest</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69957e41 ">
              <p>Objectname_SM__dlm</p>
              <p style="margin-bottom:0;">Example: Individual_SM__dlm</p>
            </td>

            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d69957e44 ">SEGMENT_MEMBERSHIP</td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69957e38 ">Objectname - History</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d69957e41 ">
              <p>Objectname_SMH__dlm</p>
              <p style="margin-bottom:0;">Example: Individual_SMH__dlm</p>
            </td>

            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d69957e44 ">SEGMENT_MEMBERSHIP</td>

          </tr>
        </tbody>
      </table>

You can interact with segment membership data in three ways.

- To verify the segmentation results, view the data in Data Explorer.
- To find insights in a business dashboard, interact with the data in Tableau.
- Query the segment membership DMO using SOQL, Query APIs, or the segmentation REST API.

- **[Segment Membership DMO Schema](https://help.salesforce.com/s/articleView?id=data.c360_a_segment_membership_dmo_schema.htm&release=264.0.0&type=5)**  
    The segment membership DMO has these object-level and field-level schema attributes. These fields are available in the latest and history segment membership DMOs.
- **[View Segment Members in Data Explorer](https://help.salesforce.com/s/articleView?id=data.c360_a_membership_data_data_explorer.htm&release=264.0.0&type=5)**  
    After publishing your segment in Data 360, you can validate the segment membership in Data Explorer.
- **[Query Data in Data Model using Tableau](https://help.salesforce.com/s/articleView?id=data.c360_a_membership_data_data_model.htm&release=264.0.0&type=5)**  
    Download your segment membership data in Data 360 and then analyze in Tableau.
- **[Query Data using SOQL](https://help.salesforce.com/s/articleView?id=data.c360_a_membership_data_soql.htm&release=264.0.0&type=5)**  
    In Data 360, you can analyze segment membership data using SOQL in Data Explorer.

#### See Also

- [_Salesforce Help_: Manage Data 360 Objects and Field Mappings](https://help.salesforce.com/s/articleView?id=data.c360_a_delete_data_model_object.htm&release=264.0.0&type=5 "Edit or remove objects and field mappings associated with a data model object (DMO) or data lake object (DLO). Manage mappings and objects to ensure data accuracy and maintain the integrity of your data model.")