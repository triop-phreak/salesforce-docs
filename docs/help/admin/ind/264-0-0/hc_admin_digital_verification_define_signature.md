---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96b7c6ae691a2ab9a56acadd42b6bd804b918a33ea5552eb2a60e99bd6925fd6
title: Define a Signature
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_digital_verification_define_signature.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_verification_define_signature.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51e0517a8104b634d067d33d66e28809a8f93138364320322b1c641f1566decf
description: After you create a signature trail, define signature details such as the order of designated verifiers and whether designated verifiers belong to a user group or have a specific participant role. You also set the text for the pre- and post-signing reasons.
products:
  - Life Sciences
release: "264"
---
# Define a Signature

After you create a signature trail, define signature details such as the order of designated verifiers and whether designated verifiers belong to a user group or have a specific participant role. You also set the text for the pre- and post-signing reasons.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24249e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24249e66 ">To create digital verification setup records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24249e66 ">
              <p>Health Cloud Advanced Therapy Orchestration permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Chain of
                Custody User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Digital Verification Setup Details**, and then click **New**.
2. In Digital Verification Setup, select the signature trail to which this signature belongs.
3. In Designated Verifier, select **Group** or **Participant Role**. Then select a user group or participant role. Any user in the group or with this role can sign the record when it’s ready for signing. Leave blank to assign a specific user at runtime.
4. In Pre-Verification, enter the message that verifiers see before they sign.
5. In Post-Verification, enter the message that verifiers see after they sign.
6. In Verifier Rank, select the order of this verifier in the signature trail.
    
    For example, select **First Verifier** if this verifier must sign first. Verifier Rank is required for both the sequential and parallel verification processes.
7. Save your changes.