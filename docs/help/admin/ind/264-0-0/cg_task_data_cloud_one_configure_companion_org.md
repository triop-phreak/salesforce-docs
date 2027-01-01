---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a67b5048188a08196a987b5093cb1a94b0787f51b20dc71c7517fadaad431f40
title: Ingest Data from a Companion Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_data_cloud_one_configure_companion_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_data_cloud_one_configure_companion_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30e2eb7359f02b9972d45ef7f69c8bf5c93545773954137ec9bd72118eb9154c
description: After the connection status is active, complete the companion org setup.
products:
  - Consumer Goods
release: "264"
---
# Ingest Data from a Companion Org

After the connection status is active, complete the companion org setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54849e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54849e61 ">Configure companion org</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54849e61 ">Data Cloud One</td>

          </tr>
        </tbody>
      </table>

Make sure that you prepare you companion org.

- Assign the Data Cloud One permission set to your user to perform these steps in the home org.
- Enable the Permission to access the Action Plans feature, Manage and Run Retail Execution CPG, and Manage Industries Visit system permission in the Data Cloud Salesforce Connector permission set.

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