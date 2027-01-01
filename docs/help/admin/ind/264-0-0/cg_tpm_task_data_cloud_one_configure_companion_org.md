---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4843e2b42c8c5c524b8e39d8f8f7a2eeaa40ce124b3435c1d67a472431974c7f
title: Ingest Data from a Companion Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_tpm_task_data_cloud_one_configure_companion_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_tpm_task_data_cloud_one_configure_companion_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56e32dd624412b0f5553dc494cb123ce062478568d6ff91b3ccecdf0041b404f
description: Transfer data from a Salesforce companion org into your home org by configuring a data stream.
products:
  - Consumer Goods
release: "264"
---
# Ingest Data from a Companion Org

Transfer data from a Salesforce companion org into your home org by configuring a data stream.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40498e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40498e64 ">Configure companion org</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40498e64 ">Data Cloud One</td>

          </tr>
        </tbody>
      </table>

Make sure that you prepare you companion org.

- Assign the Data Cloud One permission set to your user to perform these steps in the home org.
- Enable the Permission to access the Manage and Run Retail Execution CPG system permission in the Data Cloud Salesforce Connector permission set.

When you ingest data from a companion org, users in that org can see only the data model objects (DMOs) in their data explorer. They can't see the underlying data lake objects (DLOs).

1. In your companion org, create a record.
    
    For example, create an Account Receivable record named Kroger store 301.
2. In your home org, configure a data stream.
    1. Go to the **Data Streams** tab and create a new stream.
    2. Select **Salesforce CRM** as the data source.
    3. Choose the specific companion org (e.g., Companion Org One) and the object to ingest (e.g., Account Receivable).
    4. Assign the stream to a data space (e.g., Test Data Space One).
3. Verify the data flow in the home org.
    1. After a short delay, open the **Data Explorer**.
    2. Confirm that the new record (Kroger store 301) appears in the correct data space.