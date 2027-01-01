---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 985220f9f7f902540d020a07c30af3fe0a57dc4e9f18f57374a84aeb3ccdab96
title: Create Relationship Cards to Show Account Information on Vehicle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_set_up_relationship_cards_account_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_set_up_relationship_cards_account_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ba512b9c9687db954966c6e49f691e1b1375cdd4c9aa0ec34be28d3ca5d22c9
description: You can create relationship cards that display the stakeholder information related to a vehicle on the Vehicle record page.
products:
  - Automotive
release: "264"
---
# Create Relationship Cards to Show Account Information on Vehicle

You can create relationship cards that display the stakeholder information related to a vehicle on the Vehicle record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

The card draws information from the Account and Asset Account Participant records related to a vehicle. While the Account object is related to the Vehicle object, the Asset Account Participant object is related to the Account object. Here are the fields on the Account and Asset Account Participant records that users want to refer to on the cards.

 
| Field | Object Where Info Is Stored |
| --- | --- |
| Account Phone | Account |
| Account Type | Account |
| Name | Asset Account Participant |
| Stakeholder Role | Asset Account Participant |

Select source objects and fields for the card.

1. In Setup, select **Relationship Card Type Manager**, and click **New**.
2. Specify these details.
    - Reference Name: Vehicle Accounts
    - Developer Name: VehicleAccounts
    - Select Object: Vehicle
    - How is this card related to the page where it appears: Indirectly
    - Select Object: Account
    - Many-to-Many Relationship: AssetAccountParticipant
    - Source Field for Card: AccountId
    - Source Field for Record Page: VehicleId
3. Click **Save & Edit Fields**.

![Design a relationship card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_design_a_relationship_card.png)

Select fields to display on the card.

1. Add the fields from the Account object.
    1. For the Indirect Source Object, select **Account**.
    2. Select the **Account Phone** and **Account Type** fields, and add the selected fields to the card.
2. Add the fields from the Asset Account Participant object.
    1. For the Indirect Source Object, select **AssetAccountParticipant**.
    2. Select the **Name** and **Stakeholder Role** fields, and add the selected fields to the card.
3. Change the order of the Name field by dragging it above the Account Phone field in the Selected Fields panel.
4. Save your changes.

![Select fields on a relationship card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_design_the_content_of_the_card.png)

After creating the card, you can activate the card and add it to the record page layout of the Vehicle object.