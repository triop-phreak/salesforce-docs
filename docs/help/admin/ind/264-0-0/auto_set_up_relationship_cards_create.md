---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71295e2c450128b6934474369780d5e8ce4d8c24ef2709557acab52b8e1f9104
title: Relationship Cards in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_set_up_relationship_cards_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_set_up_relationship_cards_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a720f8974beb91a2d5e58f2c59312799fd58fe677c6e4f4d4eba2945bd24a4fd
description: Create a relationship card, specify where you want the cards to appear, and then connect the cards to the objects that the cards are to draw information from. Then, choose the information you want the cards to display.
products:
  - Automotive
release: "264"
---
# Relationship Cards in Automotive Cloud

Create a relationship card, specify where you want the cards to appear, and then connect the cards to the objects that the cards are to draw information from. Then, choose the information you want the cards to display.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Configure a new relationship card by using the Relationship Card Type Manager in Setup. Here’s how you can configure your relationship cards.

## Design a Relationship Card

On the Design a Relationship Card page, choose where you want the card to appear and the objects that the card draws information from. The table describes the fields on the Design a Relationship Card page.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d109840e72">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d109840e75">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" headers="d109840e72 d109840e75 ">
              <strong>Name the Card </strong>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d109840e72 ">Reference Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d109840e75 ">Give your card a meaningful name.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d109840e72 ">Developer Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d109840e75 ">Name of the card that appears in Setup.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" headers="d109840e72 d109840e75 ">
              <strong>What page will this card appear on?
              </strong>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d109840e72 ">Select Object</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d109840e75 ">Choose the object whose record page the card appears on. Example: Vehicle.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d109840e72 ">Select Record Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d109840e75 ">Choose the object’s record type, if any, that the card appears on.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d109840e72 ">How is this card related to the page where it appears?</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d109840e75 ">
              <p>Choose how the object where the information you want the card to display is related to
                the object where the card appears.</p>
              <ul>
                <li>Same object: The information you want to display is on the object where the card
                  appears.</li>

                <li>Directly: The information you want to display is on an object directly related to the
                  object where the card appears.</li>

                <li>Indirectly: The information you want to display is in a junction object that connects
                  the base object to the object where the card appears.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" headers="d109840e72 d109840e75 ">
              <strong> Which object holds the principal information
                this card displays?</strong>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d109840e72 ">Select Object</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d109840e75 ">Use this field if the object is directly or indirectly related to the page where the
              card appears. For example, select Contact as the indirectly related object for Vehicle where
              the card appears. Account is related to Asset and Asset is related to Vehicle.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d109840e72 ">Select Record Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d109840e75 ">Use this field if the object is directly or indirectly related to the page where the
              card appears. Select the object’s record type, if any, where the information is stored.
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d109840e72 ">Many-to-Many Relationship</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d109840e75 ">Use this field if the object is directly or indirectly related to the page where the
              card appears. Select an object, such as Asset Contact Participant, which has a many-to-many
              relationship with Asset and Contact.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d109840e72 ">Source Field for Card</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d109840e75 ">Use this field if the object is indirectly related to the page where the card appears.
              For example, select ContactId as the field that is indirectly associated with Vehicle via
              Asset.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d109840e72 ">Source Field for Record Page</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d109840e75 ">Use this field if the object is indirectly related to the page where the card appears.
              For example, select VehicleId as the field that is associated with Vehicle.</td>

          </tr>
        </tbody>
      </table>

![Design a relationship card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_design_a_relationship_card.png)

## Design the content of the card

On the Design the content of the card page, select the fields that you want the card to show. Choose a source object or an object related to the source object, and add fields from it. The table describes the fields on the Design the content of the card page.

 
| Field | Description |
| --- | --- |
| Indirect Source Object | Choose a source object from the objects you selected on the Design a Relationship Card page. You can add fields from the source object or objects related to the source object. |
| Select fields from source object | From the selected source object, add the fields that you want to appear on the card. |
| Select fields from objects related to the source object | Add fields from an object related to the source object. You can select fields from a parent or child object of the source object, or an object related two or three levels away from the source object. |

You can change the order of the selected fields and rename them in the Selected Fields pane.

![Design the content of the card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_design_the_content_of_the_card.png)

Finally, activate the card, and add it to the desired page layout to display it on the chosen page.

#### See Also

- [_Salesforce Help_: Get Stakeholder Information from Relationship Cards](https://help.salesforce.com/s/articleView?id=ind.auto_relationship_cards_user.htm&release=264.0.0&type=5 "Use relationship cards to view all stakeholders associated with a vehicle record. Based on how your admin has configured the relationship cards and the Vehicle page layout, you can see cards for each asset account participant and asset contact participant associated with a Vehicle record.")