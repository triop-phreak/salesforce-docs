---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee79ef8788330a50b9a4c39e2b23bb5c46cbc1f7c08b19a8cd21962a7aa45be7
title: Analyze a Data Processing Engine Run in Explainability Mode
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/rebates_explainability_apex.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.rebates_explainability_apex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89720a029f014ec78733dd5c856c4482d454577767c58f85aa45d378bfe1477a
description: View how records flow through a Data Processing Engine (DPE) definition by analyzing a run in Explainability mode. Use detailed counts for checkpoints or output nodes to validate the setup and confirm that eligibility criteria are applied correctly.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Analyze a Data Processing Engine Run in Explainability Mode

View how records flow through a Data Processing Engine (DPE) definition by analyzing a run in Explainability mode. Use detailed counts for checkpoints or output nodes to validate the setup and confirm that eligibility criteria are applied correctly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20450e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20450e65 ">To run a DPE in explainability mode:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20450e65 ">Rebate Management Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. Click **Setup**, and select **Developer Console**.
2. Click **Debug** and select **Open Execute Anonymous Window**.
3. Paste the following script. Replace the BatchJobPart ID with the value for the node you want to review.
    
    ```
    try {
                BatchJobPart record = [
                    SELECT RecordFileBody, RecordFileName 
                    FROM BatchJobPart 
                    WHERE Id = '0meLT000000YonMYAS'
                    LIMIT 1
                ];
    
                Blob decodedBlob = record.RecordFileBody;
                String fileData = decodedBlob != null ? decodedBlob.toString() : 'No file data found.';
    
                System.debug('Decoded File Data: ' + fileData);
            } catch (Exception e) {
                System.debug('Error: ' + e.getMessage());
       }
    ```
4. Click **Execute**.
5. Open the Logs tab in the Developer Console and double-click the most recent **Execute Anonymous** log entry.
6. In the Execution Log, select the **Debug Only** checkbox.
7. Locate the log entry starting with **Decoded File Data:** to view the retrieved output records.

The decoded output data for the selected DPE node is displayed in the debug logs. Use this data to verify how records were processed during the DPE run and confirm expected outcomes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note If no records are returned, the log may display the error: _“List has no rows for assignment to SObject”_. Verify that the BatchJobPart ID is correct and corresponds to a valid DPE run node that contains data.