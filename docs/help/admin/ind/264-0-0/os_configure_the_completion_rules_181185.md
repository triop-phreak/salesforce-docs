---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04774905f8e082f3e72d704816bba3b55e748d6aecbf4b8be9a154c789180017
title: Configure the Completion Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_configure_the_completion_rules_181185.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_configure_the_completion_rules_181185.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7a5bfa6f0cdc7d6a0de6bae77446aa5be9e76b54f039f24445da5e473672b7b
description: The completion rules in the Report Card State Model include base object direct lookups of linked object fields. That is, they use Salesforce child-to-parent Relationship Query notation.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure the Completion Rules

The completion rules in the Report Card State Model include base object direct lookups of linked object fields. That is, they use Salesforce child-to-parent Relationship Query notation.

To configure the rules for the Enrolled to Completed and Incomplete to Completed transitions:

1. Under the Enrolled to Completed transition, click **Add Rule**.
2. Specify the following settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d255372e41">
                  <p style="margin-bottom:0;">Setting</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d255372e46">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d255372e41 ">
                  <p style="margin-bottom:0;">Active</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d255372e46 ">
                  <p style="margin-bottom:0;">(checked)</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d255372e41 ">
                  <p style="margin-bottom:0;">Name</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d255372e46 ">
                  <p style="margin-bottom:0;">Completion Requirement</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d255372e41 ">
                  <p style="margin-bottom:0;">Conditions</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d255372e46 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">vlocity_ins__Report_Card__c.vlocity_ins__Grade__c != "I" &amp;&amp; vlocity_ins__Report_Card__c.vlocity_ins__ContactId__r.vlocity_ins__IsActive__c == true</code></pre>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d255372e41 ">
                  <p style="margin-bottom:0;">Success Message</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d255372e46 ">
                  <p style="margin-bottom:0;">Course completed</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d255372e41 ">
                  <p style="margin-bottom:0;">Failure Message</p>
                </td>
                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d255372e46 ">
                  <p style="margin-bottom:0;">Course incomplete</p>
                </td>
              </tr>
            </tbody>
          </table>
3. Under the Incomplete to Completed transition, click **Add Rule**.
4. Specify the same settings as in step 2, except set the **Name** to Completion Requirement 2.
    
    Don't worry about the actions yet — we'll get to those in the [Workflow for Creating Actions for States and Rules](https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_creating_actions_for_states_and_rules_181325.htm&release=264.0.0&type=5 "You can define Vlocity Actions for your State Model and invoke them in two ways: by arrival at specific States, or by State Rules (in Spring '20 or later releases). These actions can invoke Apex methods (in Spring '20 or later releases), OmniScripts, Cards components, and more. In the Report Card State Model, all of the actions send emails to the student.").

[Configure the Grade Rules](https://help.salesforce.com/s/articleView?id=ind.os_configure_the_grade_rules_181256.htm&release=264.0.0&type=5 "The final transition rules you must configure in the example are for the Completed to Passed transition.")