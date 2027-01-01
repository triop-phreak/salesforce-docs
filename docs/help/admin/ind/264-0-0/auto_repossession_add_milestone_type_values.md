---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cefa0c4f8b0f2f778e2ded7e2eafd48b1ddc2c52d8db64fc291b26ab026d567
title: Add Milestone Type Values for Collection Plan Milestones
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_repossession_add_milestone_type_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_repossession_add_milestone_type_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3cfe900210e935539059d0d323a55411b39fa28c63669f71dc1fc42c764ba600
description: Add picklist values on the Milestone Type field before you can assign icons or let compliance automation create milestones.
products:
  - Automotive
release: "264"
---
# Add Milestone Type Values for Collection Plan Milestones

Add picklist values on the Milestone Type field before you can assign icons or let compliance automation create milestones.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24933e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24933e63 ">To add picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24933e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Collection Plan Milestone ships with no Milestone Type picklist values, so this step is required even if you use only the compliance framework's standard notice milestones.

1. From **Setup**, in the Quick Find box, enter **Object Manager**, and then select **Object Manager**.
2. Select **Collection Plan Milestone**, and then select **Fields & Relationships**.
3. Select **Milestone Type**, and then click **New** in the Values list.
4. Add a Milestone Type value that exactly matches each Notice Type value you use on your Repossession Notice Rules and Logs.
    
    The milestone-creation flow copies the log's Notice Type directly into the milestone's Milestone Type, so the two must match character-for-character. For example, a NoticeOfDefault notice type needs a NoticeOfDefault Milestone Type value. Milestone Type is a restricted picklist. If a Notice Type has no matching Milestone Type value, saving the notice log fails with an INVALID\_OR\_NULL\_FOR\_RESTRICTED\_PICKLIST error.
5. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note If your Repossession Notice Rules also create Financial Account Milestones, verify that the same notice-type values exist on the Financial Account Milestone object's Milestone Type field, or add them. Then the milestone-creation flow can set the matching type there too instead of defaulting to a shared value.

Now that you've added Milestone Type values, admins can assign icons to them, and the compliance framework's milestone-creation automation can set them on new milestones. See [Assign Icons to Collection Plan Milestone Types](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_assign_milestone_icons.htm&type=5&language=en_US).