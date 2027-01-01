---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20a3c95c03af7aa1ba5d65a30f1a038546d43b1984fecc30270cb68deb6ebde3
title: Substitution Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_substitutionmanagement.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_substitutionmanagement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ca0200f1503906c121a598fbdda136f61ce757ea578ef6936871150f2be6f63
description: Maintain service continuity for customers in the absence of reps who handle the account. Define substitutes for sales reps for specific periods and for specific customers. The substitute performs key operations for the unavailable reps’ customers.
products:
  - Consumer Goods
release: "264"
---
# Substitution Management

Maintain service continuity for customers in the absence of reps who handle the account. Define substitutes for sales reps for specific periods and for specific customers. The substitute performs key operations for the unavailable reps’ customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
            </p>
          </td>

        </tr>
      </tbody>
    </table>

When you assign a substitute to a customer, make sure that:

- The substituted user is an active customer manager in the substitution period.
- The sales org for the customer and the substitution record is the same.

With Substitution Management you can:

- Create a substitution record that includes details such as the substitute for each account and the period of substitution.
- Give a substitute access to the unavailable rep’s data a few days before, during, and a few days after the substitution period so that the substitute can manage their agenda.
- Assign one substitute for all the customers who are serviced by the unavailable rep.
- Assign multiple substitutes to one customer who's serviced by the unavailable rep. But make sure that the validity period for each substitute responsible for servicing the customer is different. For example, define a substitute for NTO Store for day 1 and another substitute for the same store for day 2.

When the EffectiveAccountManagerSyncBatch batch process runs, the substitutes are added to the account as customer manager, and they're added to the account team for a substitution period with a start date greater than the current date. Substitutes can view or access the account records only after they’re added to the account team. You can see the substitutes in the Customer Manager related list of the account.

A substitute can access the Account object and all objects that have a master-detail relationship with the account. To give a substitute access to Orders and Visits, implement one or more platform-based sharing methods. See [Sharing and Record Access Feature](https://help.salesforce.com/s/articleView?id=platform.managing_the_sharing_model.htm&type=5&language=en_US).

The table describes the roles and responsibilities of users who can work with substitution management.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9159e105">Role</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9159e108">Responsibility</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d9159e105 ">Sales Support</td>

          <td data-label="Responsibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d9159e108 ">
            <ul>
              <li>Create and edit substitutions</li>

              <li>Review substitutions</li>

              <li>Activate and deactivate substitutions</li>

              <li>Add, remove, or review substitutions</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d9159e105 ">Supervisor</td>

          <td data-label="Responsibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d9159e108 ">
            <ul>
              <li>Define substitutes for a specific period</li>

              <li>Create and edit substitutions</li>

              <li>Review substitutions</li>

              <li>Activate and deactivate substitutions</li>

              <li>Add, remove, or review substitutions</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

## Considerations

Keep these considerations in mind when a user activates a substitution for a period that is valid for the current date.

- The user activating the substitution must be one of ‌ these to create account team member records.
    - Owner of the account
    - A user higher in the role hierarchy of the record owner
    - A user with the Modify All permission for the object
    - A Salesforce admin
- The user activating the substitution must have write permissions on the account to create customer manager records.
- The operation to add account team members is done by the Apex that is by default configured to run with sharing.

You can also bypass the sharing restriction when adding team members with a substitution period valid for Today by creating a custom setting. See [Manage Custom Setting for Substitution Valid for Today](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_custom_setting_substitution.htm&type=5&language=en_US).

- **[Assign a Substitute to a Customer](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_substitutions.htm&release=264.0.0&type=5)**  
    When a sales rep is unavailable, create a substitution record to capture absence details, such as the name of the rep and the period of absence. You can assign the substitutes for the original rep to the customers. You can assign one substitute to one customer, multiple substitutes to one customer, or one substitute to multiple customers.