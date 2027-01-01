---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf2325edd534f7a8e8fb5cf9f647ba5331a8f95ec520d801619f43505b98c600
title: Create a Partner-Facing Campaign with Eligibility Criteria
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pem_create_partner_facing_campaign.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pem_create_partner_facing_campaign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db0f507c31b2b9fcda95ea30ffbbe0ca2bb58ce026e05bd0ba91ecae4fffb704
description: Publish an approved campaign to Campaign Marketplace and control which partners qualify when they request to sign up.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Create a Partner-Facing Campaign with Eligibility Criteria

Publish an approved campaign to Campaign Marketplace and control which partners qualify when they request to sign up.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong> Editions in Agentforce for Sales with Partner Ecosystem Management - Members, Partner Ecosystem Management - Login.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d14411e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14411e69 ">To create a partner-facing campaign:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14411e69 ">Create on Campaigns</td>

          </tr>
        </tbody>
      </table>

Salesforce evaluates eligibility when a partner selects the sign-up action. As a result, a campaign can appear in Campaign Marketplace to partners who don't qualify.

1. Create a standard campaign, or open the campaign that you want to offer to partners.
2. Mark the campaign as partner-facing.
3. Turn on campaign sign-up for partners.
4. Choose whether partner users can add leads and contacts to the campaign.
5. To restrict sign-up, turn on eligibility criteria and define the partner conditions in the expression builder.
6. Add the approved marketing assets that each partner child campaign inherits.
7. Click **Save**.
    
    The campaign appears in Campaign Marketplace. Salesforce evaluates the eligibility expression when a partner selects the sign-up action.
8. To remove an existing eligibility criteria, navigate to the flow record, find the **Enrollment Eligibility Criteria** field.
9. Click edit and deselect the eligibility criteria you want to remove.
10. Click **Save**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-partner_cloud-264-0-0-production-enus/54b25c0e-6536-4ff0-aadd-b2ecaa96092f/images/icon_example.png)

Example

To offer a product-launch campaign only to Gold partners with available market development funds, combine the loyalty-tier and fund-availability conditions.