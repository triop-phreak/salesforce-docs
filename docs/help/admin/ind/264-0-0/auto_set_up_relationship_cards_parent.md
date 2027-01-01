---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0fb13c317b587ba305348d6b4bd434970b9d237555239ee7402daa2751ea800
title: Configure Relationship Cards for Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_set_up_relationship_cards_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_set_up_relationship_cards_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6345f0433da50bfa9ebfe50bf473430ae20635ce52da09064a278b192de7bb03
description: Use Relationship Cards to show key information about stakeholders related to a vehicle’s lifecycle. After identifying the information that your users refer to, use the card setup flow to configure the relationship cards, and then add the cards to the desired page layouts.
products:
  - Automotive
release: "264"
---
# Configure Relationship Cards for Automotive Cloud

Use Relationship Cards to show key information about stakeholders related to a vehicle’s lifecycle. After identifying the information that your users refer to, use the card setup flow to configure the relationship cards, and then add the cards to the desired page layouts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Users can learn about the stakeholders related to an account, contact, or vehicle by looking at the relationship cards on the relevant record page itself, instead of hopping to other pages. Users can view relationship cards on the Account, Contact, and Vehicle pages. A relationship card can draw content from related objects that are up to three levels away and display specific fields from those objects.

For example, you can design a relationship card to display information about Accounts related to a vehicle on the Vehicle record page. Each card can get information from fields in the Account object like the Account Name and Account Type fields. It can also draw information from fields in related objects, such as the Name and Stakeholder Role fields in the Asset Account Participant object.

![Relationship cards on Vehicle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_relationship_card_vehicle.png)

- **[Relationship Cards in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_set_up_relationship_cards_create.htm&release=264.0.0&type=5)**  
    Create a relationship card, specify where you want the cards to appear, and then connect the cards to the objects that the cards are to draw information from. Then, choose the information you want the cards to display.
- **[Create Relationship Cards to Show Account Information on Vehicle](https://help.salesforce.com/s/articleView?id=ind.auto_set_up_relationship_cards_account_example.htm&release=264.0.0&type=5)**  
    You can create relationship cards that display the stakeholder information related to a vehicle on the Vehicle record page.