---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d79767e518781ed1849657bed13098931614d2c362c7212a0e15a0799fc3ab4
title: Activate the Milestone Expiry Flows for Repossession Notices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_repossession_activate_milestone_expiry_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_repossession_activate_milestone_expiry_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ecf4748f83573db06a402e076654bd9e10fb14e6cf62dc836fc61188f12590b
description: Clone and activate the reference flows that automatically expire Collection Plan Milestones and Financial Account Milestones, and set the expiry offset for your business.
products:
  - Automotive
release: "264"
---
# Activate the Milestone Expiry Flows for Repossession Notices

Clone and activate the reference flows that automatically expire Collection Plan Milestones and Financial Account Milestones, and set the expiry offset for your business.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45198e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45198e63 ">To clone and activate the flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45198e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Milestones must already be created from Repossession Notice Logs. See [Collection Plan Milestones for Repossession Notices](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_collection_plan_milestones.htm&type=5&language=en_US).

1. From **Setup**, in the Quick Find box, enter **Flows**, and then select **Flows**.
2. Open **Repossession: Expire Collection Plan Milestones**.
3. Clone the flow.
    
    Salesforce ships it as an inactive reference flow, so you activate your own copy rather than the shipped version.
4. Open the scheduled path **Expiry Date Plus One Day**, and set the **Offset** to the grace period your business uses after a milestone's Expired Date.
    
    The shipped reference uses a 1-minute offset for demo purposes only.
5. Save and activate your cloned flow.
6. Repeat these steps for **Repossession: Expire Financial Account Milestones**.

Collection Plan Milestones and Financial Account Milestones automatically move from Active to Expired on their calculated expiry date, without a separate batch or scheduled job.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note Scheduled paths run asynchronously, so the actual stage change can lag the calculated expiry time by several minutes, depending on org load. This is expected platform behavior, not a defect.

See also: [Collection Plan Milestones for Repossession Notices](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_collection_plan_milestones.htm&type=5&language=en_US).