---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb0a51eb85587894ca3aa4eff3c016d3cd159ce788a11798d467b0ba0292b26a
title: Turn On Buyer Relationship Map
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/buyer_relationship_map_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.buyer_relationship_map_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97b1491b7438deb19d33bb0cbabeeedb9e642e4ea0f396fd72708523c69e8eea
description: Learn how to turn on Buyer Relationship Map.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Turn On Buyer Relationship Map

Learn how to turn on Buyer Relationship Map.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong> Editions with Sales, and <strong>Agentforce 1 Sales Edition</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d123936e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d123936e71 ">To enable or disable Buyer Relationship Map: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d123936e71 ">
              <p style="margin-bottom:0;">Customize Application OR Modify All Data</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d123936e71 ">To view the Buyer Relationship Map setup page: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d123936e71 ">View Setup and Configurations </td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_tip.png)

Tip Check out this feature in Salesforce Go! Find a guided setup experience, explore more content, discover related features, and monitor feature usage. See [Discover and Set Up Features With Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.setup_salesforce_go.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter map, and then select **Buyer Relationship Map**.
2. Turn on Buyer Relationship Map.
    
    The Buyer Attributes, Department Group, and Seniority Level fields are now available to add to contacts. To automatically complete these values from your email activity, turn on Automatic Contact Enhancements.
3. To see the new fields on the contact record, add them to the Contact record layout. Buyer Attributes, Department Group, and Seniority Level fields are available with all profiles except custom and minimum-access. To provide access, use field-level security in Object Manager.

#### See Also

- [Set Up Automatic Contact Enhancements](https://help.salesforce.com/s/articleView?id=sales.automatic_contact_enhancements_setup.htm&release=264.0.0&type=5 "Turn on Automatic Contact Enhancements, add fields to the contact record layout and list views, and recognize when the feature is on.")