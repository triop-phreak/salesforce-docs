---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e774794ba988c56eb60d62be067cbd59ba6ce06f75bf1e67cd5c14dc5925ba32
title: Test the Salesforce Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_setup_test_connector.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_test_connector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6115702370b7957a86a8b71298fedb18432604c917f800c72ae6d192625530af
description: After you set up the Salesforce Connector, you can test it to make sure that it syncs properly.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Test the Salesforce Connector

After you set up the Salesforce Connector, you can test it to make sure that it syncs properly.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d81440e48">Test</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d81440e51">Steps</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Test" class="slds-cell-wrap" style="vertical-align:top;" headers="d81440e48 ">Sync a new prospect with an existing lead or contact record</td>

            <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d81440e51 ">
              <ol>
                <li>Create a prospect who exists in Salesforce.</li>

                <li>To test manual sync, open the prospect record and click Sync with CRM. </li>

                <li>To test the automatic sync, wait 10–15 minutes to see if the connector initiates
                  a sync.</li>

              </ol>
            </td>

          </tr>
          <tr class="">
            <td data-label="Test" class="slds-cell-wrap" style="vertical-align:top;" headers="d81440e48 ">Sync a new prospect who doesn’t exist in Salesforce</td>

            <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d81440e51 ">
              <ol>
                <li>Create a prospect who doesn’t exist in Salesforce.</li>

                <li>Create a lead or contact record in Salesforce with the same email address.</li>

                <li>From the prospect record, click Sync with CRM or wait 10–15 minutes to see if
                  the connector initiates a sync.</li>

              </ol>
            </td>

          </tr>
          <tr class="">
            <td data-label="Test" class="slds-cell-wrap" style="vertical-align:top;" headers="d81440e48 ">Assign a prospect</td>

            <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d81440e51 ">
              <ol>
                <li>Create a prospect who doesn’t exist in Salesforce.</li>

                <li>Assign the prospect to a Sales user.</li>

                <li>From the prospect record, click Sync with CRM or wait 10–15 minutes to see if
                  the connector initiates a sync.</li>

              </ol>
            </td>

          </tr>
          <tr class="">
            <td data-label="Test" class="slds-cell-wrap" style="vertical-align:top;" headers="d81440e48 ">Create a prospect from a Salesforce record</td>

            <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d81440e51 ">
              <p>This test applies only if you have this connector setting enabled: Automatically
                create prospects in Pardot if they’re created in Salesforce.</p>
              <ol>
                <li>Create a lead or contact record. If your business unit doesn’t allow multiple prospects
                  with the same email address, use an email that doesn’t exist in <span>Account Engagement</span>
                  yet.</li>
                <li>Wait 10–15 minutes to see if a prospect record is created.</li>
              </ol>
            </td>

          </tr>
        </tbody>
      </table>