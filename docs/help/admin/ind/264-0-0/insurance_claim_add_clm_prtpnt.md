---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05a2ebf477561c2448c9947a206ec7f7d65de04c57bc73cb414291c04db2d2c1
title: Add a Claim Participant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_add_clm_prtpnt.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_add_clm_prtpnt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 517bf6c7fa6411b913ade007c01686c3fa6e44158ee305c6ec4c8cb9258f6564
description: Add a new participant to a claim by associating them with an account or contact, assigning a role, and linking them to a specific insurance policy.
products:
  - Insurance
release: "264"
---
# Add a Claim Participant

Add a new participant to a claim by associating them with an account or contact, assigning a role, and linking them to a specific insurance policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110300e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d110300e62 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Claims**.
2. Select a claim from the list view.
3. Navigate to the Participants tab.
4. Click **Add Participant**. The Claim and Claim Instance Identifier fields are auto-generated but you can override the value while adding the claim participant.
    
    You can add, edit, delete, and customize the fields on this page. See [Manage Fields for a Specific Object](https://help.salesforce.com/s/articleView?id=platform.viewing_fields.htm&language=en_US).
5. In the Participant Account and Participant Contact fields, search and select a value to associate a Contact or an Account to the participant.
    
    If both an Account and a Contact are associated, the Account record takes priority, and its details are used for the participant's name and contact information.
6. Select **Injured** if the claim participant was injured in the accident.
7. To assign a role, move the desired values from Available to Chosen by using the arrow buttons.
    
    A claim participant can be assigned more than one role.
8. In the Insurance Policy Participant field, search and select the participant from the policy number that’s associated with the claim. You can refer to the policy number from the details tab of the claim record page.
9. Save your changes.