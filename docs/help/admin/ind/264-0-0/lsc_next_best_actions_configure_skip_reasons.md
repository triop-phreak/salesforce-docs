---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cfe9c87f6fdad0f8a637e99db9e38884c670f5edc4fd79531c995eb87173b503
title: Configure Skip Reasons for a Next Best Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_next_best_actions_configure_skip_reasons.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_next_best_actions_configure_skip_reasons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d31f5a172da888562f9849c4ffc27a0854481fb0d254ef46a714e37fda4bf3e
description: Configure skip reasons so that users can dismiss a recommendation and provide feedback explaining why they skipped it. A user can skip a recommendation that’s current, actionable, or past due. Upcoming and completed recommendations don't show skip options. Use skip reasons to track adoption and improve future recommendations.
products:
  - Life Sciences
release: "264"
---
# Configure Skip Reasons for a Next Best Action

Configure skip reasons so that users can dismiss a recommendation and provide feedback explaining why they skipped it. A user can skip a recommendation that’s current, actionable, or past due. Upcoming and completed recommendations don't show skip options. Use skip reasons to track adoption and improve future recommendations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63894e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63894e66 ">To configure Life Sciences next best actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63894e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, click **Object Manager** and select **Territory Account Recommended Action**.
2. Select **Fields and Relationships**, and then select the **Skip Reason** field.
3. In Skip Reason Picklist Values, click **New** to add new values.
4. Save your changes.