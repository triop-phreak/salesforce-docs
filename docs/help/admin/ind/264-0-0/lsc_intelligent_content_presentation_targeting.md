---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbf432a6f120e6646360fd26dfd083acaeed4ece29e63b8b43a37cfa2975866d
title: Set Up Presentation Targeting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_intelligent_content_presentation_targeting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_intelligent_content_presentation_targeting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7f6e724c67e401bbec5b6a97cbc94775d0abf51dc597ed5cbd10ea8c36b90b0
description: To help field users see the right materials and show content to the right audiences, target presentations to specific accounts and territories. Guide users to the most appropriate presentations for their context, or show users only presentations that are specifically targeted. Show warnings if sales reps add accounts that aren’t targeted to a presentation, or prevent reps from adding accounts that aren’t targeted.
products:
  - Life Sciences
release: "264"
---
# Set Up Presentation Targeting

To help field users see the right materials and show content to the right audiences, target presentations to specific accounts and territories. Guide users to the most appropriate presentations for their context, or show users only presentations that are specifically targeted. Show warnings if sales reps add accounts that aren’t targeted to a presentation, or prevent reps from adding accounts that aren’t targeted.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58545e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58545e66 ">To set up presentation targeting:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58545e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Before you set up presentation targeting, find the Source System IDs of the presentations from the App Launcher or from the Intelligent Content tile in the Admin Console. Source System IDs are unique, customer-provided IDs on presentation records.

1. To populate Provider Account Territory Info records and permissions, [run the Align Account to Territory batch job](https://help.salesforce.com/s/articleView?id=ind.lsc_territory_management_batch_jobs_run.htm&release=264.0.0&type=5 "Automate the processing of large record volumes by running the Align Account to Territory, Align Zip to Territory, and Align Brick to Territory batch Apex jobs from the Admin Console. You can track their status and terminate them from setup as needed.").
2. On each Provider Account Territory Info record, update the Targeted Presentation Information field.
    
    Enter a semicolon-delimited list of the presentation Source System IDs to target to that account and territory.
    
    ```
    1111;2222
    ```
3. From the App Launcher, find and select **Admin Console**.
4. Select **Intelligent Content**, and then select **Presentation Settings**.
5. Under Targeted Presentation Settings, set the targeting context to determine the presentations that users can see and the accounts that they can add. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d58545e141-option" id="d58545e145">Warn</th>

            <td style="vertical-align:top;" headers="d58545e141-desc d58545e145">Use the <strong class="uicontrol">Warn</strong> context to guide users to the most appropriate
              content while still providing access to other presentations. <ul>
                <li>Sales reps can see which presentations are targeted for a healthcare professional (HCP)
                  during a visit.</li>

                <li>Sales reps can add accounts that aren’t targeted to a presentation, but they see a
                  warning.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d58545e141-option" id="d58545e165">Restrict</th>

            <td style="vertical-align:top;" headers="d58545e141-desc d58545e165">Use the <strong class="uicontrol">Restrict</strong> targeting context for regulated environments,
              sensitive content, or to enforce compliance.<ul>
                <li>Sales reps can see only presentations that are targeted for the current account during a
                  visit.</li>

                <li>Sales reps can add only targeted accounts to a presentation.</li>

              </ul>
            </td>

          </tr>
        </tbody></table>
6. Save your changes.