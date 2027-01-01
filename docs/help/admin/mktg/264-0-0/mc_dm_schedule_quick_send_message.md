---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6ecd34e251f1102e8a45ccb4d9375ee964a9745397e2fb62fcf110140da837c
title: Schedule a Quick Send Message
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_schedule_quick_send_message.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_schedule_quick_send_message.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8df4ac68bb015506100269c34867b2354f519948939ecfb43ae8b52f1babab3e
description: Schedule a single or bulk send Quick Send message. Messages are scheduled in your time zone and must be scheduled at least 5 minutes in the future. You can cancel a send up to 5 minutes before the scheduled time.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Schedule a Quick Send Message

Schedule a single or bulk send Quick Send message. Messages are scheduled in your time zone and must be scheduled at least 5 minutes in the future. You can cancel a send up to 5 minutes before the scheduled time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4001e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4001e38 ">To schedule a Quick Send message:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4001e38 ">DM Administrator and DM Administrator License permission set or DM Standard and DM
              Standard License permission</td>

          </tr>
        </tbody>
      </table>

Considerations

- You can send up to 25,000 messages for the same date and time.
- If your organization has enabled a send cap, sends are deducted when you schedule the send.

To schedule a Quick Send message, follow these steps.

1. In Salesforce, navigate to a Distributed Marketing Quick Send workflow.
2. Select the Send Settings gear icon.
3. Select a date and time.