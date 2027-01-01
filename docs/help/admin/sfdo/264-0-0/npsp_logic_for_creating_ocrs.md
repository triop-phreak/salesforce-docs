---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 781b9af534a9ff0c94c59bb4fc7019c1259c9edb4fe553a75843dc9c51689137
title: NPSP Logic for Creating Opportunity Contact Roles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_logic_for_creating_ocrs.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_logic_for_creating_ocrs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9bc24ae5c4b25ed60f29ace33b51cbe93d57ff3b18b735406251a6be7390973d
description: Learn what NPSP automation for creating soft credits takes precedence when multiple automated processes are involved.
products:
  - Nonprofit
release: "264"
---
# NPSP Logic for Creating Opportunity Contact Roles

Learn what NPSP automation for creating soft credits takes precedence when multiple automated processes are involved.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Watch the Nonprofit Salesforce How-To Series video about [Opportunity Contact Roles Logic](https://www.youtube.com/watch?v=ycdyYj11aME).

Since there are many ways to automatically create Opportunity Contact Roles and soft credits in NPSP, you may have situations where more than one automated soft credit rule applies. For example, John and Sally may be Household members, and may also have a Relationship record to track that they're siblings. If Sally makes a donation, depending on how you've configured soft credits in NPSP Settings and fields on the Relationship record, John may be eligible for both a Household member soft credit _and_ a soft credit based on his Relationship record with Sally.

It would get confusing to have multiple contact roles for the same Contact on the same Opportunity. So NPSP cleverly creates just one.

But how does it determine which one to create? For example, if the same Contact is listed as both the Honoree and Notification Recipient, how does NPSP decide which role to go with and which to ignore?

The answer, dear friends, lies in this prioritized list:

## Order of Precedence for Contact Roles

1. Primary Contact
2. Honoree Contact
3. Notification Recipient
4. Affiliated Contact (organizational gift) or Related Contact (individual gift)
5. Household Member (individual gifts only)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Individual gift means Opportunities related to a Household, One-to-One, or Individual Account. Organizational gifts means Opportunities related to an Account that is _not_ a Household, One-to-One, or Individual Account.

What the above list means is that if Bob Blackman is listed as both the Honoree Contact and the Notification Recipient on an Opportunity, NPSP will create only an Honoree Contact Role for Bob, since Honoree is higher up the chain than Notification Recipient.

On a different Opportunity, if Bob is listed as the Notification Recipient and is also an Affiliated Contact, NPSP creates a Notification Recipient contact role for Bob.

Or, if there's an Opportunity where Bob is the related Contact on a Relationship record with the Primary Contact, and Bob is also the Primary Contact's Household Member, NPSP creates the Contact Role based on the Relationship.

## Where does the Role value come from?

For most of the Opportunity Contact Roles, NPSP gets the role value from NPSP Settings. For affiliated contact and related contact Opportunity Contact Roles, NPSP gets the role value from fields on the Affiliation or Relationship record, as shown:

   
| Role Creation Based On | Where Role Value is Configured | NPSP Setting or Field Name | Individual or Organizational Opp |
| --- | --- | --- | --- |
| Primary Contact | NPSP Settings | Contact Role for Organizational Opps | Organizational |
| Primary Contact | NPSP Settings | Contact Role for Individual Opps | Individual |
| Honoree Contact | NPSP Settings | Honoree Opportunity Contact Role | both |
| Notification Recipient | NPSP Settings | Notification Recipient Contact Role | both |
| Affiliated Contact | Affiliation record | Related Opportunity Contact Role | Organizational |
| Related Contact | Relationship record | Related Opportunity Contact Role | Individual |
| Household Member | NPSP Settings | Household Member Contact Role | Individual |

## Putting It All Together

Let's look at some specific scenarios to see how all of this works.

## Scenario Overview

**NPSP Settings configuration**:

- Contact Role for Organizational Opps = "Influencer"
- Contact Role for Individual Opps = "Donor"
- Honoree Opportunity Contact Role = "Honoree"
- Notification Recipient Contact Role = "Notification Contact"
- Household Member Contact Role = "Household Member"

**Relationships and Affiliations**:

- Rufus is Trayvon's brother. They live in the same Household. The Relationship record's Related Opportunity Contact Role field has a value of "Soft Credit."
- Trayvon has an Affiliation record with the Paws Animal Shelter Account. The Related Opportunity Contact Role field on the Affiliation record has a value of "Solicitor."

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:37.5%">
            <col style="width:25%">
            <col style="width:37.5%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66423e311">Scenario</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66423e314">NPSP Creates This Opportunity Contact Role</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66423e317">Explanation</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d66423e311 ">Rufus makes a donation to your organization. On the Opportunity, he is also listed as the Honoree Contact.</td>

              <td data-label="NPSP Creates This Opportunity Contact Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d66423e314 ">
                <p>Contact = Rufus</p>
                <p style="margin-bottom:0;">Role = Donor</p>
              </td>

              <td data-label="Explanation" class="slds-cell-wrap" style="vertical-align:top;" headers="d66423e317 ">This is an Individual Opportunity (donation came from an individual, Rufus), and the Primary Contact role takes precedence over Honoree Contact.</td>

            </tr>
            <tr class="">
              <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d66423e311 ">Paws Animal Shelter makes a gift to your organization. Trayvon is listed as the Primary Contact on the Opportunity. He is also listed as the Notification Recipient.</td>

              <td data-label="NPSP Creates This Opportunity Contact Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d66423e314 ">
                <p>Contact = Trayvon</p>
                <p style="margin-bottom:0;">Role = Influencer</p>
              </td>

              <td data-label="Explanation" class="slds-cell-wrap" style="vertical-align:top;" headers="d66423e317 ">This is an Organizational Opportunity (gift is from an organization). The Primary Contact role takes precedence over the Notification Recipient.</td>

            </tr>
            <tr class="">
              <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d66423e311 ">Paws Animal Shelter makes a gift to your organization. There is no Primary Contact listed on the Opportunity.</td>

              <td data-label="NPSP Creates This Opportunity Contact Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d66423e314 ">
                <p>Contact = Trayvon</p>
                <p style="margin-bottom:0;">Role = Solicitor</p>
              </td>

              <td data-label="Explanation" class="slds-cell-wrap" style="vertical-align:top;" headers="d66423e317 ">This is an Organizational Opportunity (gift is from an organization). Since Trayvon has an Affiliation record with the organization, NPSP creates the OCR based on the Affiliation record.</td>

            </tr>
            <tr class="">
              <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d66423e311 ">Trayvon makes a gift to your organization. </td>

              <td data-label="NPSP Creates This Opportunity Contact Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d66423e314 ">
                <p>Contact = Trayvon</p>
                <p>Role = Donor</p>
                <p>and</p>
                <p>Contact = Rufus</p>
                <p style="margin-bottom:0;">Role = Soft Credit</p>
              </td>

              <td data-label="Explanation" class="slds-cell-wrap" style="vertical-align:top;" headers="d66423e317 ">Trayvon gets the Primary Contact role since he made an individual gift, and Rufus is Trayvon's Household Member and brother, but Roles configured on the Relationship take precedence over Household Member roles. </td>

            </tr>
          </tbody>
        </table>