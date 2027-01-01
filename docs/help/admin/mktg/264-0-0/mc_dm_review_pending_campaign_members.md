---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 542ea3e4ef42a3e9672777ae37baece12ba901153645a105e5b124f2b6f91813
title: Review Pending Campaign Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_review_pending_campaign_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_review_pending_campaign_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da77558bc5db0c36787c904cd234bc1fd33d424dea7d01f036a72aafbdc81eed
description: After contacts, leads, or person accounts are added to campaigns, review the new campaign members and personalize messages before sending. Use data filters to personalize messages for segments of campaign members, or select a single campaign member to make modifications for just one recipient.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Review Pending Campaign Members

After contacts, leads, or person accounts are added to campaigns, review the new campaign members and personalize messages before sending. Use data filters to personalize messages for segments of campaign members, or select a single campaign member to make modifications for just one recipient.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13301e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13301e38 ">To review pending campaign members:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13301e38 ">DMAdministrator License permission set and Administrator permission (mcdm_15
              namespace) or DMStandard License permission set and Standard permission (mcdm_15 namespace)
              is required.</td>

          </tr>
        </tbody>
      </table>

1. In Salesforce, navigate to your campaign.
2. In the Campaign Messages component, click **Segmented Send**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note If this option isn’t available, there aren’t any campaign members to review.
3. To add columns to your Pending Member Table, click the settings gear on the table, and then click **Select Fields to Display** to add, remove, or reorder accessible fields.
4. To search, enter the first or last name of a campaign member in the Quick Search box.
5. To sort, click the header of any field. Click the header again to reverse the sort order. Results are sorted alphabetically or in ascending or descending order based on the field type. You can sort unencrypted fields.
6. To filter pending members, click the filter icon, select a campaign member field, and enter a filter value. You can filter on unencrypted fields.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_tip.png)
    
    Tip To filter on multiple criteria at once, select **Add Filter.** Filter criteria use the AND operator.
7. To personalize messages for campaign members, select campaign members, and click **Personalize**.
8. To approve campaign members for receiving messages, select campaign members, and click **Ready**.
9. To opt campaign members out of receiving messages, select campaign members, and click **Reject**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_tip.png)
    
    Tip If you approved or rejected a campaign member and want to reset the status, select the campaign member, and click **Reset to Pending**.
10. Click **Submit Members**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_tip.png)
    
    Tip If your organization uses manual approvals, sometimes you see a Submit button to click instead. Your messages send after they’re approved.
11. Repeat this process to message more segments.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_tip.png)
    
    Tip Your organization can decide how many individuals you can include in a segment, up to 500 per segment. If your total audience is more than the maximum segment size, create and submit your first segment. You can then create a segment to personalize and submit.

#### See Also

- [Personalize Campaign Messages](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_personalize_messages.htm&release=264.0.0&type=5 "As a Distributed Marketing user, you can personalize the message content for contacts, leads, or person accounts to receive campaign messages.")
- [Set Default Personalization for a Campaign](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_set_default_personalization.htm&release=264.0.0&type=5 "As a standard Distributed Marketing user, streamline your Distributed Marketing experience by creating default customizations for message templates within specific campaigns. These customizations can be modified for individual recipients when you review them before sending.")