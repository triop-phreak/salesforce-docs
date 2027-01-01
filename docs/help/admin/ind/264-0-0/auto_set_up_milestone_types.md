---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 807582dd6a5ac92d0091bb188581c61893b309dfc3ac1d33723f2abc0938fa62
title: Create or Update Event and Milestone Types in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_set_up_milestone_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_set_up_milestone_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ec717276ca4e59be008e2748e07b0fe3702ad70c07f8c9c87048c1c26e6df13
description: Add event types or milestone types for person life events, business milestones, financial account milestones, and asset milestones if the default types don't meet your business needs. You can deactivate the values that you don't need.
products:
  - Automotive
release: "264"
---
# Create or Update Event and Milestone Types in Automotive Cloud

Add event types or milestone types for person life events, business milestones, financial account milestones, and asset milestones if the default types don't meet your business needs. You can deactivate the values that you don't need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29011e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29011e63 ">To customize events and milestones:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29011e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Object Manager, search for and select Person Life Event, Business Milestone, Financial Account Milestone or Asset Milestone.
2. Click **Fields & Relationships**, and then select **Event Type** or **Milestone Type**.
3. Under Event Type Picklist Values or Milestone Type Picklist Values, click **New**, and then add the new event types or milestone types.
4. Select the Default checkbox to make a picklist value the default option for selection.
5. Under Event Type Picklist Values or Milestone Type Picklist Values, click **Deactivate** next to the value that you want to deactivate.
6. To activate an inactive event type or milestone type, under Inactive Values, click **Activate** next to the value.
7. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note If you use Translation Workbench, notify your translators when you add or update picklist values so that the new picklist values are translated.