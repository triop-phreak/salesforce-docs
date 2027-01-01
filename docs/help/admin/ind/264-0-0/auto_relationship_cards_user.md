---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d448850f47b72c5ae7d187449fcfe9b7c61d037abd27894ee573bd6da22e963
title: Get Stakeholder Information from Relationship Cards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_relationship_cards_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_relationship_cards_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e464c3bb2f92b83267cf9dddb1457404565497d9c7c324f335d261176056f8a4
description: Use relationship cards to view all stakeholders associated with a vehicle record. Based on how your admin has configured the relationship cards and the Vehicle page layout, you can see cards for each asset account participant and asset contact participant associated with a Vehicle record.
products:
  - Automotive
release: "264"
---
# Get Stakeholder Information from Relationship Cards

Use relationship cards to view all stakeholders associated with a vehicle record. Based on how your admin has configured the relationship cards and the Vehicle page layout, you can see cards for each asset account participant and asset contact participant associated with a Vehicle record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Make sure your admin has added the Relationship Cards component to the Vehicle record page layout that’s assigned to your user profile.

Relationship cards can connect and display several types of information. For example, you can view each Account that’s associated with the Asset record for a vehicle. The accounts can be sales dealers, service dealers, owners, or customers.

You can also have relationship cards that show the various Contact records associated with the Asset record for a vehicle. The contacts can be sales relationship managers, borrowers, or drivers.

Review the key information for each stakeholder on the card, and click the card to open the Account or Contact record.

![Relationship cards showing asset account information on Vehicle.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_vehicle_relationship_cards.png)

#### See Also

- [_Salesforce Help_: Configure Relationship Cards for Vehicles](https://help.salesforce.com/s/articleView?id=ind.auto_set_up_relationship_cards_parent.htm&release=264.0.0&type=5 "Use Relationship Cards to show key information about stakeholders related to a vehicle’s lifecycle. After identifying the information that your users refer to, use the card setup flow to configure the relationship cards, and then add the cards to the desired page layouts.")