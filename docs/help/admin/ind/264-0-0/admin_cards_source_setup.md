---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c39cada7082a03a48e8b3320affc9e3c18ac46cc24560cec1dd68b235c07875
title: Set Up the Information Sources for a Relationship Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_cards_source_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_cards_source_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ab2e4a9b7beba1df47fdca93e460e1a564856e0e1720c1f0f6b7750920f580c
description: Relationship cards show your users information about practitioners and the facilities where they work. What is shown on the card is up to you. It might include the doctor’s contact information, accounts the practitioner has a relationship with (employer, hospital affiliations, practice locations, billing company, etc.), details of the practitioner’s relationship to those accounts, and some key information about the related accounts.
products:
  - Health
release: "264"
---
# Set Up the Information Sources for a Relationship Card

Relationship cards show your users information about practitioners and the facilities where they work. What is shown on the card is up to you. It might include the doctor’s contact information, accounts the practitioner has a relationship with (employer, hospital affiliations, practice locations, billing company, etc.), details of the practitioner’s relationship to those accounts, and some key information about the related accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

As an example, let’s build a relationship card that users will encounter on the Contact record page when they look up a doctor. This card will provide the key things users need to know in order to interact with a given practitioner at a specific facility. In this case, that practitioner is Dr. Carol Peterson, who works at General Hospital. (If Dr. Peterson also works at other locations, a similar card shows up to describe her activities at each location.) We’ll assume users will want to see a few key fields on the card:

| Field | Purpose | Object Where Info is Stored |
| --- | --- | --- |
| Effective To | When Dr. Peterson’s working relationship with General Hospital is scheduled to end. | Healthcare Practitioner Facility |
| Effective From | When Dr. Peterson’s working relationship with General Hospital began. | Healthcare Practitioner Facility |
| Operating Hours | Times during which Dr. Peterson sees patients at General Hospital. | Operating Hours |
| Time zone | The time zone General Hospital is in. | Operating Hours |
| Payer Network Name | Health insurance company that covers Dr. Peterson’s work at General Hospital. | Healthcare Payer Network |
| Network Type | The type of insurance plan, such as PPO, HMO, or EPO. | Healthcare Payer Network |
| Driving Directions | Instructions for getting to General Hospital. | Location |

This relationship card makes it unnecessary for a care coordinator or call center agent to find the relevant record in each object in order to determine Dr. Peterson’s suitability for a patient. Instead, they can see all the key information in one place.

![sources for relationship card content](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/relationship_card_sources.png)

1. In Setup, enter Relationship Card Type Manager in the Quick Find box, then select **Relationship Card Type Manager**.
2. Click **New**.
3. Give the card a name that describes what it’s for, such as “Doctor-Hospital Relationship.”
    
    Select the page your users will see this card on. In this case, it will be the Contact record page. Pick the Master record type.
4. Specify how the object where the basic information is coming from is related to the Contact object, which is where the user will see the card.
    
    In the simplest case, all the information you need would be in the Contact object. In that case, you could select **Same object** and be done. In this case, however, we want to show some further information that’s not in the Contact object. The information about Dr. Peterson’s available hours comes from the Operating Hours object; the information about insurance coverage comes from the Healthcare Payer Network object, and the travel directions come from the Location object. All of these objects are related to the Contact object through the Healthcare Practitioner Facility object, so we’ll select **Indirectly**.
5. Select the object that contains the essential information.
    
    You can think of it as a hub-and-spoke model, with the Healthcare Practitioner Facility object as the hub, because the main point of the card is to show the practitioner's available hours at the facility. If the main point were to show a provider’s qualifications, we might choose the Accreditation object as the hub.

Now you're ready to design the card itself, with information drawn from the objects you've selected.