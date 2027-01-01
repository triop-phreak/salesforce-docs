---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02c20fde851a00d9d6a9f33968414512a7a6d9a021aec48c7030157882d8b507
title: Clone the Send Email to Account Contacts Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_crisis_center_clone_send_email_to_account_contacts_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_crisis_center_clone_send_email_to_account_contacts_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83a3e74d87ab5cf5656ba47fdd25645d09182de875c69db497ecbdaf5897e61d
description: Clone the Send Email to Account Contacts flow and add your Experience site URL to the emails sent to care facility admins. Clicking the link redirects admins to your Experience site, where they can update the available bed count in their facilities and confirm the availability of requested beds for referrals.
products:
  - Health
release: "264"
---
# Clone the Send Email to Account Contacts Flow

Clone the Send Email to Account Contacts flow and add your Experience site URL to the emails sent to care facility admins. Clicking the link redirects admins to your Experience site, where they can update the available bed count in their facilities and confirm the availability of requested beds for referrals.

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
      </table>

1. From Setup, in the Quick Find box, enter Flows, and select **Flows**.
2. Find and select the **Send Email to Account Contacts** flow.
3. To clone the flow, in the Flow Builder toolbar, click **Save As Flow**.
4. Enter a label, API name, and description for the cloned flow and click **Save**. The cloned flow automatically opens in Flow Builder.
5. In the Toolbox search bar, find and select **UpdateBedCountEmailBodyTextTemplate**.
6. Double-click the **Update Available Bed Count Form** hyperlink, add your Experience site URL, click **Save**, and then click **Done**.
7. Repeat steps 5 and 6 for the **ConfirmBedAvailabilityEmailBodyTextTemplate**.
8. Save and activate your flow.