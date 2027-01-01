---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 847ae103bc27dda8434f5365831b5160f7c71ddf662c93b9365154672553b160
title: Set Up Stage Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_set_up_stg_mngmt.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_set_up_stg_mngmt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 148282b21457c34acea406ccc3ce2f567922ce591b188266db95b23fa298a5c4
description: Define how a claim progresses through the different stages in your claim process. Create a stage definition for the Claim object and configure stage transitions for each stage.
products:
  - Insurance
release: "264"
---
# Set Up Stage Management

Define how a claim progresses through the different stages in your claim process. Create a stage definition for the Claim object and configure stage transitions for each stage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52363e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d52363e62 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note Before setting up Stage Management, create at least one record type for the Claim object. If you create stage definitions without record types and add record types later, the stage transitions and any rules based on those transitions become invalid.

1. Enable the Stage Management setting.
    1. From Setup, in the Quick Find box, find and select **Stage Management**.
    2. Turn on **Stage Management**.
2. Create a stage definition.
    1. From the Stage Management page, click **New**.
    2. Enter a name for the stage definition.
    3. In the Reference Object, select **Claim**.
    4. In the Reference Object Field, select **Status**.
    5. If needed, select a record type for the Claim object.
    6. Save the stage definition.
3. Configure stage transitions to define stage movement for the Claim object. For example, define the stage transition to move the claim from the Submitted stage to the Approved stage and from the Submitted stage to the Rejected stage.
    1. Click the name of the stage definition to open the definition in the Stage Management console.
    2. In the Stage Management console, to add a stage transition for the source stage, click **Add Stage Transition**.
    3. In Transition To, select the target stage.
    4. Click **Add**.
        
        Add stage transitions for all stages to create a stage transition plan for your business process.
4. Activate the stage definition.