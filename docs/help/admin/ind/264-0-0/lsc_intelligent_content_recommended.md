---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c922919f1df7535d9d88300baddee2735bc8e9dac5400d4838c9f3a6f6238f9
title: Set Up Recommended Presentations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_intelligent_content_recommended.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_recommended.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e8f4d731674c42ecad82d10348e81320546a590fa684a81cd1caf576d571d4c
description: Define recommended presentations to help sales reps engage more effectively with their accounts. When users open the content library or the presentation player from an account, they can filter by recommended presentations to select the best content for that account and territory.
products:
  - Life Sciences
release: "264"
---
# Set Up Recommended Presentations

Define recommended presentations to help sales reps engage more effectively with their accounts. When users open the content library or the presentation player from an account, they can filter by recommended presentations to select the best content for that account and territory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63089e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63089e66 ">To set up recommended presentations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63089e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

When you create and save presentations in the Admin Console, Salesforce automatically generates unique IDs for each presentation record. Before you set up recommended presentations, open the list of presentation records from the App Launcher and add the Presentation ID field to the list view. Find and save the IDs for the presentations that you want to recommend.

Select recommended presentations based on engagement history, account profiles, and preferences or specialties. To drive prioritization for recommended presentations, you can use your own scoring logic or leverage large language models. You can also use other Salesforce features such as scheduled Apex jobs, Flow Builder, or Flow Orchestration to refresh recommended presentations and make sure that recommendations are timely and relevant.

1. To populate Provider Account Territory Info records and permissions, [run the Align Account to Territory batch job](https://help.salesforce.com/s/articleView?id=ind.lsc_territory_management_batch_jobs_run.htm&release=264.0.0&type=5 "Automate the processing of large record volumes by running the Align Account to Territory, Align Zip to Territory, and Align Brick to Territory batch Apex jobs from the Admin Console. You can track their status and terminate them from setup as needed.").
2. On each Provider Account Territory Info record, update the Recommended Presentation Information field.
    
    In JSON format, enter the IDs of the presentations to recommend and the order to recommend them in.
    
    ```
    {
        "Data": [
            { "Id": <presentation id>, "Order": 1 },
            { "Id": <presentation id>, "Order": 2 }
        ]
    }
    ```
3. Save your changes.