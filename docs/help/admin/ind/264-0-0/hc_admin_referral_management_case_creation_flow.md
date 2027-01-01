---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d1a366330f65ee69f385c441cabb8d44994d2545ff2f04a96f56e95755aeafe
title: Configure the Create Case and Update Clinical Service Request Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_case_creation_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_case_creation_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 476271534e0c88c94d70c8fc9c2353d91ff55d6e588851493fe9051fa770bad8
description: To support the Create Case and Update Clinical Service Request flow, create picklist values used in the flow.
products:
  - Health
release: "264"
---
# Configure the Create Case and Update Clinical Service Request Flow

To support the Create Case and Update Clinical Service Request flow, create picklist values used in the flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d50795e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e68 ">To open, edit, create, activate or deactivate a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e68 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e68 ">To create record types and picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50795e68 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. [Create a case record type](https://help.salesforce.com/s/articleView?id=platform.creating_record_types.htm&language=en_US) for referrals.
2. Add Referral as a picklist value for the Source Channel field on the Clinical Service Request object.
3. Add Referral as a picklist value to the Case Origin field on the Case object.
4. Verify that the Create Case and Update Clinical Service Request flow is active.