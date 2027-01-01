---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a236b3837b8307bd4d3152f4608a0d27298e019cb1b92d9eb12ddbd3c3f8460
title: Update Database Configuration for Zero Copy Data Streams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_update_db_schema_after_deployment.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_update_db_schema_after_deployment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf174997a1910f50866a9c6572e2de3944ad4246cbd62e517d4fbd5aa4d8ecb2
description: When deploying a data kit that contains zero copy data streams, you can update the target database, schema, or table after deployment to match your target environment.
products:
  - Data 360
release: "264"
---
# Update Database Configuration for Zero Copy Data Streams

When deploying a data kit that contains zero copy data streams, you can update the target database, schema, or table after deployment to match your target environment.

### Required Editions

This allows you to promote configurations across environments (sandbox to production) where each environment points to different schemas or tables without recreating the data stream.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93554e38">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93554e38 ">To update database configurations</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93554e38 ">
              <p>Permission set: </p><a name="c360_update_db_schema_after_deployment__ul_hph_ylx_rjc"><!-- --></a>
              <ul id="c360_update_db_schema_after_deployment__ul_hph_ylx_rjc">
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data 360, go to the **Data Streams** tab.
2. Next to the deployed zero copy data stream, from the dropdown, select **Edit Data Stream**.
3. In the Database Configuration section, update the Target Database, Schema, and Table to match your environment.
4. Click **Save**.
    
    Data 360 validates that the new target has the same schema definition as the original. If the schema differs, the operation fails.