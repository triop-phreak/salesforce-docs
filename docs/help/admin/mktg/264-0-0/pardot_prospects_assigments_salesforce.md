---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21dda5d18528bae70f4ef0a3acb3783fd4eb5a09e433965cbe018ae9456fb1a7
title: Assignment Actions for Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_prospects_assigments_salesforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_prospects_assigments_salesforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bde3c2554b1bc2f8ce6d03ef5b117323ff6db94af6aa5e48866595104bb57309
description: You can integrate prospect assignment with Salesforce with Account Engagement automation tools. Assign prospects to queues, or use active assignment rules.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Assignment Actions for Salesforce

You can integrate prospect assignment with Salesforce with Account Engagement automation tools. Assign prospects to queues, or use active assignment rules.

## Assignment Action Options with Salesforce

These assignment actions are available in business units with a verified Salesforce connector.

- Assign to queue—Assigns a prospect to a Salesforce lead queue when the requirements of the rule are fulfilled. This action doesn’t reassign prospects who already have an owner. Don’t use this action if your connector is set up for reverse syncing.
- Assign prospect via Salesforce active assignment rule—Pushes a prospect to your Salesforce active assignment rule when the rule requirements are met. The prospect is synced to Salesforce without an owner. After the rule assigns the prospect, it’s synced back to Account Engagement with the assigned owner. This action doesn’t reassign prospects who already have an owner.

## Reassignments and Connected Users

We recommend creating and connecting Account Engagement users for each Salesforce user that is regularly assigned leads or contacts. Use Salesforce User Sync or manually map users so that assignments sync seamlessly between the two systems. If the Salesforce user isn’t connected with the Account Engagement user, a prospect’s assigned owner doesn’t match between systems.

After a record is assigned in both systems, the reassignment must be made in Salesforce.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Assignment and Reassignment Scenarios">
        <caption>Assignment and Reassignment Scenarios</caption>
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107044e77">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107044e80">Action</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107044e83">Result</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d107044e77 ">
              <p>Salesforce record doesn’t exist.</p>
              <p style="margin-bottom:0;"><span>Account Engagement</span> record exists and is ready to be assigned.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d107044e80 "><span>Account Engagement</span> record is assigned to a user that isn’t connected to a Salesforce
              user.</td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d107044e83 ">Record is created in Salesforce and assigned to the connector user. This assignment is
              the default assignment.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d107044e77 ">
              <p>Salesforce record is created.</p>
              <p style="margin-bottom:0;"><span>Account Engagement</span> record doesn’t exist.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d107044e80 ">Salesforce record is created and assigned to a user that isn’t connected to an <span>Account Engagement</span> user.</td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d107044e83 ">If your connector is configured to create prospects when a record is created in
              Salesforce, an unassigned prospect is created in <span>Account Engagement</span>.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d107044e77 ">
              <p>Salesforce record exists in Salesforce and is ready to be reassigned.</p>
              <p style="margin-bottom:0;"><span>Account Engagement</span> record exists in <span>Account Engagement</span>.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d107044e80 ">Salesforce record is reassigned to a user that isn’t connected to an <span>Account Engagement</span> user.</td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d107044e83 "><span>Account Engagement</span> record remains assigned to the original assigned user.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d107044e77 ">
              <p>Salesforce record exists in Salesforce and is ready to be reassigned.</p>
              <p style="margin-bottom:0;"><span>Account Engagement</span> record exists in <span>Account Engagement</span>.</p>
            </td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d107044e80 ">Salesforce record is reassigned to a user that is connected to an <span>Account Engagement</span>
              user.</td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d107044e83 ">The assigned user is updated in <span>Account Engagement</span>.</td>

          </tr>
        </tbody>
      </table>