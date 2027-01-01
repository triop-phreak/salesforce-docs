---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 777c8fbdb67b81f5dc245eebaa6f267f5464513d66831a3cba8b2522c4c0942d
title: Configure the Grade Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_configure_the_grade_rules_181256.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_configure_the_grade_rules_181256.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4c1402ac3effa16565ec3fac2124b2ab81140aba765c0833808a8db34e753f0
description: The final transition rules you must configure in the example are for the Completed to Passed transition.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure the Grade Rules

The final transition rules you must configure in the example are for the Completed to Passed transition.

1. Under the Completed to Passed transition, click **Add Rule**.
2. Specify the following settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d373451e36">
                  <p style="margin-bottom:0;">Setting</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d373451e41">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d373451e36 ">
                  <p style="margin-bottom:0;">Active</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d373451e41 ">
                  <p style="margin-bottom:0;">(checked)</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d373451e36 ">
                  <p style="margin-bottom:0;">Name</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d373451e41 ">
                  <p style="margin-bottom:0;">Grade is A</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d373451e36 ">
                  <p style="margin-bottom:0;">Conditions</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d373451e41 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">vlocity_ins__Report_Card__c.vlocity_ins__Grade__c == "A"</code></pre>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d373451e36 ">
                  <p style="margin-bottom:0;">Success Message</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d373451e41 ">
                  <p style="margin-bottom:0;">Grade is A</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d373451e36 ">
                  <p style="margin-bottom:0;">Failure Message</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d373451e41 ">
                  <p style="margin-bottom:0;">Grade not A</p>
                </td>
              </tr>
            </tbody>
          </table>
3. Repeat steps 1 and 2 three more times, except change all instances of `A` to `B`, then `C`, then `D`.
4. Make sure the Rules Administration tab looks like this:
    
    ![Grade Rules Configuration Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/reportcardstaterules.png)

This is the last task in the current workflow. For the next task in the parent workflow, see [Workflow for Creating Actions for States and Rules](https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_creating_actions_for_states_and_rules_181325.htm&release=264.0.0&type=5 "You can define Vlocity Actions for your State Model and invoke them in two ways: by arrival at specific States, or by State Rules (in Spring '20 or later releases). These actions can invoke Apex methods (in Spring '20 or later releases), OmniScripts, Cards components, and more. In the Report Card State Model, all of the actions send emails to the student.").