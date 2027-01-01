---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 086dbf57a8967ceef250df81b30f8c0efb01bbca7a0aef20d54af3b181c6da76
title: Clone the Send Emails to Request Facility Bed Availability Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_crisis_center_clone_and_configure_bed_availability_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_crisis_center_clone_and_configure_bed_availability_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60fe651f267bed6f750e3c6b2cfa4b9e2925eef6177f719945ff6404b7d531bf
description: Clone the Send Emails to Request Facility Bed Availability flow and set the cloned flow to run on a schedule. This flow sends emails to facility admins that includes a link to your Experience site, where they can update their available care facility bed count. This update is automatically reflected in your org.
products:
  - Health
release: "264"
---
# Clone the Send Emails to Request Facility Bed Availability Flow

Clone the Send Emails to Request Facility Bed Availability flow and set the cloned flow to run on a schedule. This flow sends emails to facility admins that includes a link to your Experience site, where they can update their available care facility bed count. This update is automatically reflected in your org.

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
2. Find and select the **Send Emails to Request Facility Bed Availability** flow.
3. To clone the flow, in the Flow Builder toolbar, click **Save As New Flow**.
4. Enter a label, API name, and description for the cloned flow, and then click **Save**. The cloned flow automatically opens in Flow Builder.
5. Click the **Start** element, click **Edit**, and set the schedule for the flow.
6. Save and activate your flow.