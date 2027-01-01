---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3259aa2dd0edc54e70e3709dd615fb0c7d57a2691186678633df74cc6c5d4ebf
title: Hide Sensitive Life Event Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_hide_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_hide_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e944ca482667137d168feb794ead752e7aeffd646fc2720092d4c5790da4e0da
description: At times, it’s inappropriate to mention a life event because the patient hasn’t yet experienced or isn’t likely to experience that life event. When you hide a life event type, it doesn’t appear on the Life Events component until you add a life event of that type for the patient.
products:
  - Health
release: "264"
---
# Hide Sensitive Life Event Types

At times, it’s inappropriate to mention a life event because the patient hasn’t yet experienced or isn’t likely to experience that life event. When you hide a life event type, it doesn’t appear on the Life Events component until you add a life event of that type for the patient.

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
      </table>

Ask your Salesforce representative to make person accounts available in your organization.

1. From Setup, in the Quick Find box, enter App Builder, and then select **Lightning App Builder**.
2. Open a page that contains the Life Events component. For example, open Patient Console with Pinned Leftbar and click **Edit**.
3. In the properties pane, click **Select** under Hide Event Types (Person Accounts or Contacts).
4. Drag the event types that you want to hide from Available to **Selected**, and then click **OK**.
5. Save the page.