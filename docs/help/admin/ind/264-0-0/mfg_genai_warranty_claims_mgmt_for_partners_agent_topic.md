---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffbd36ed47bc03f89c31b97988eb8f80a80df6d7249870dccc9b053698867a5c
title: "Subagent: Warranty Claims Management"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_genai_warranty_claims_mgmt_for_partners_agent_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_genai_warranty_claims_mgmt_for_partners_agent_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 491c90ac7703a48f7cf867bb46356dd6a1ce054436ffc8e2a3a9cf297b0781e2
description: Customers or partners can use the Warranty Claims Management subagent from an Experience Cloud site to summarize submitted warranty claims, check the status of their claims, and validate the warranty information of their assets or parts.
products:
  - Manufacturing
release: "264"
---
# Subagent: Warranty Claims Management

Customers or partners can use the Warranty Claims Management subagent from an Experience Cloud site to summarize submitted warranty claims, check the status of their claims, and validate the warranty information of their assets or parts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
              with the Agentforce for Manufacturing add-on or included in Agentforce 1
              Manufacturing Edition. Requires each user to have the Agentforce for Manufacturing
              add-on to access the action.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">WarrantyClaimsManagement</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a name="mfg_genai_warranty_claims_mgmt_for_partners_agent_topic__ul_m21_ghl_njc"><!-- --></a>
              <ul id="mfg_genai_warranty_claims_mgmt_for_partners_agent_topic__ul_m21_ghl_njc">
                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_get_wrnty_claims_for_acct.htm&amp;type=5&amp;language=en_US" target="_blank">​Get Warranty Claims for Account</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_send_eml_to_contacts.htm&amp;type=5&amp;language=en_US" target="_blank">​​Send Email to Contacts</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_get_wrnty_rel_rec_summ.htm&amp;type=5&amp;language=en_US" target="_blank">​Get Warranty Related Record
                    Summary</a>​​</li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_check_asset_wrnty.htm&amp;type=5&amp;language=en_US" target="_blank">​Check Asset For Warranty​​</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_srch_cust_acct.htm&amp;type=5&amp;language=en_US" target="_blank">​Search Customer Accounts​​</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_check_cov_for_parts.htm&amp;type=5&amp;language=en_US" target="_blank">Check Coverage for Parts</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Subagent

- “Summarize this warranty record”
- “Check if this part is under warranty coverage"