---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9570965072dd1d4b761d53cfe6ef84124a016258c3ea1278fcff9de433219ced
title: Set Up Collaborative Campaigns (Auto Send)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_setup_auto_send.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_setup_auto_send.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4c1774019e55a52f938a875c3fa253520159870c8c7205737358d41a0146a28
description: Coordinate with your business users to plan your campaign launch at a specified date and time. With the proper permission set, you can set up an Auto Send for a Campaign. At the selected date and time, all campaign members not yet sent to and not part of a scheduled or bulk send are added to the Auto Send campaign journey. Your business users can add up to 25,000 members for an Auto Send campaign. If more than one campaign is scheduled by the same person for the same time and date, your business users can still send to a total of 25,000 members.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Set Up Collaborative Campaigns (Auto Send)

Coordinate with your business users to plan your campaign launch at a specified date and time. With the proper permission set, you can set up an Auto Send for a Campaign. At the selected date and time, all campaign members not yet sent to and not part of a scheduled or bulk send are added to the Auto Send campaign journey. Your business users can add up to 25,000 members for an Auto Send campaign. If more than one campaign is scheduled by the same person for the same time and date, your business users can still send to a total of 25,000 members.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33272e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33272e38 ">To set up a collaborative campaign:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33272e38 ">DMAdministrator License permission set and Administrator permission (mcdm_15
              namespace) or DMStandard License permission set and Standard permission (mcdm_15 namespace),
              and the DM Auto Send permission set.</td>

          </tr>
        </tbody>
      </table>

1. In Salesforce, navigate to your campaign.
2. Click the cog wheel icon, and select Auto Send.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note You can set up one Auto Send per campaign.
3. Choose the send date and time for the campaign to launch.
4. Submit your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_example.png)

Example

Your insurance company has a centralized marketing team and individual smaller marketers or teams at dealerships who sell their insurance. You want the centralized marketing team to configure the automatic sending date and time when a Distributed Marketing Campaign is released to the insurance reps. The individual reps can then add up to 25,000 members to the campaign. The campaign sends at the time and date that the centralized marketing team set up.