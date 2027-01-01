---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9dc6186f1cb1c0395f5852aa101ca98da5214d0771924eb7a8545a1d1389c9c5
title: Configure Stage Assignment Rules for Visa Transaction Disputes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_tdm_config_stg_assign_rules_visa_trxn_dspt.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_config_stg_assign_rules_visa_trxn_dspt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21a6128dd9c1a0ccaaba1763a389ed4203bf39dbcf565b22955c8694737320ff
description: Apply the Visa-specific workflow whenever a transaction dispute originates from this payment network. Setting up an assignment rule criteria prevent dispute processing errors by matching the correct stage definition to the transaction network type.
products:
  - Financial Services
release: "264"
---
# Configure Stage Assignment Rules for Visa Transaction Disputes

Apply the Visa-specific workflow whenever a transaction dispute originates from this payment network. Setting up an assignment rule criteria prevent dispute processing errors by matching the correct stage definition to the transaction network type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d225498e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d225498e71 ">To create a stage assignment rule for Visa transaction disputes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d225498e71 ">
              <p>Stage Management Design User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard OR Financial Services Cloud Extension OR FSC
                Service</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Stage Definition Assignments, and then select **Stage Definition Assignments**.
2. Click **New**.
3. Enter a name and developer name for the assignment.
4. Select **Dispute Item** as the reference object.
5. For stage definition, select the definition that you created.
6. Save your changes.
7. Open the stage definition assignment that you created.
8. In the stage assignment rule criteria section, click **New**.
9. Enter a name for the stage assignment rule criteria.
10. Select **All Conditions Are Met (AND)** as the expression type.
11. Click **Add Condition**.
12. Select **Payment Network** as the field name.
13. Enter Equals as the operator and Visa as the value.
14. For stage definition, select the definition that you created.
15. Save your changes.
16. Active the stage assignment rule criteria.