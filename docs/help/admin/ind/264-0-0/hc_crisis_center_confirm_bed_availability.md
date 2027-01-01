---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91ee36880219ffd7af2a0dc6c47a98bdae769fffe0c7979bd59ab42e96a07c9f
title: Confirm Bed Availability for Referral Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_crisis_center_confirm_bed_availability.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_crisis_center_confirm_bed_availability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2314de365780efedec985155ed016be2e9850ae77a57226d6fac1c82ec9b793
description: Ensure that clients receive timely care by confirming the availability of requested beds in care facilities for referrals.
products:
  - Health
release: "264"
---
# Confirm Bed Availability for Referral Requests

Ensure that clients receive timely care by confirming the availability of requested beds in care facilities for referrals.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91782e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91782e66 ">To use the Crisis Support Center Management app: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91782e66 ">Manage Crisis Support Center Management App</td>

          </tr>
        </tbody>
      </table>

Confirm the availability of a requested bed in your org manually if a facility admin hasn’t confirmed it on the Experience site.

1. From the App Launcher, find and select **Clinical Service Requests**.
2. In the Clinical Service Requests list view page, click ![dropdown arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/lex_icon_action_list_item_dropdown.png) for the referral request you want to confirm.
3. Click **Confirm Bed Availability**.
4. Confirm if the requested bed for the referral is available by selecting either **Yes** or **No**.
5. Enter any comments you have.
6. Click **Submit**.

If you selected Yes to confirm bed availability, the referral request status changes to Completed. If you selected No to confirm that the requested bed isn’t available for a client, the referral request status changes to Revoked.