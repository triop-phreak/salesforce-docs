---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e90e78d5ec2b26cd854744eba01989fd3c8517e28f1ce746f46d98a35215525
title: Connect to Google BigQuery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_add_bigquery.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_add_bigquery.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a20f906f8bea7beda01b52de2a0476b097d122f30796b5bccfd4f7e0b9657817
description: Bring your Google BigQuery data into Tableau Next with the Google BigQuery connector.
products:
  - Tableau Next
release: "264"
---
# Connect to Google BigQuery

Bring your Google BigQuery data into Tableau Next with the Google BigQuery connector.

## Connect to Google BigQuery

1. In a Tableau Next workspace, click **Add**.
2. Select Data, and then select **From Connector**.
3. Locate and select the Google BigQuery connector.
4. Configure the connection details, and then click **Sign In**.

All settings require a value, unless otherwise indicated.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44787e89">&nbsp;</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44787e91">&nbsp;</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d44787e89 ">Connection Name</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d44787e91 ">Identifies the connections. Use a convention that lets you easily distinguish between
                different connections.</td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d44787e89 ">Authentication Option</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d44787e91 ">
                <p>Select <strong class="uicontrol">Private Key Pair</strong></p>
                <p>or</p>
                <p style="margin-bottom:0;"><strong class="uicontrol">Identity Provider
                    Based</strong>.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d44787e89 ">Project ID</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d44787e91 ">Enter the <kbd>project_id</kbd> value from the JSON file.</td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d44787e89 ">Service Account Email</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d44787e91 ">Enter the <kbd>email</kbd> value from the JSON file.</td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d44787e89 ">SSH Private Key</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d44787e91 ">
                <p>For private key pair authentication, enter the <kbd>private_key</kbd>
                  value from the JSON file.</p>
                <p>or</p>
                <p style="margin-bottom:0;">Select <strong class="uicontrol">Upload Private Key File</strong> and
                  upload the private key file.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d44787e89 ">External Id</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d44787e91 ">For identity provider-based authentication, enter
                <kbd>thing</kbd>.
              </td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d44787e89 ">OIDC Client Config</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d44787e91 ">For identity provider-based authentication, enter
                <kbd>thing</kbd>.
              </td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d44787e89 ">Enable Large Result Set</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d44787e91 ">Optional setting. If selected, thing. If not selected, other thing.</td>

            </tr>
          </tbody>
        </table>