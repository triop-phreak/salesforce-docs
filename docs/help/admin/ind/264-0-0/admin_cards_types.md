---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7179d277c841344e5594e2c0c981a6e2a7507bffa0d7d40021a14da67afc898c
title: Types of Provider Cards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_cards_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_cards_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 940b5416a277c81fff1856c5c5aae75602a60a968418d4a8180093d8418610aa
description: Relationship cards can connect and display a lot of different types of information. Here are some common kinds of relationship information that you'd want to display on a provider relationship card, and how you'd initially set it up using out-of-the-box Health Cloud.
products:
  - Health
release: "264"
---
# Types of Provider Cards

Relationship cards can connect and display a lot of different types of information. Here are some common kinds of relationship information that you'd want to display on a provider relationship card, and how you'd initially set it up using out-of-the-box Health Cloud.

Which practitioners work at this facility?

In this example, the practitioner is modeled as a person account.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">Displaying On</td><td class="slds-cell-wrap">Account page</td></tr><tr class=""><td class="slds-cell-wrap">Object relationship</td><td class="slds-cell-wrap">Account to Person Account</td></tr><tr class=""><td class="slds-cell-wrap">Card-Page Relationship</td><td class="slds-cell-wrap">Direct</td></tr><tr class=""><td class="slds-cell-wrap">Object containing the principal information</td><td class="slds-cell-wrap">Healthcare Practitioner Facility</td></tr><tr class=""><td class="slds-cell-wrap">Source Object</td><td class="slds-cell-wrap">AccountId</td></tr></tbody></table>

Which facilities does this practitioner work at?

In this example, facilities are modeled as accounts and practitioners are modeled as person accounts.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">Displaying On</td><td class="slds-cell-wrap">Person Account page</td></tr><tr class=""><td class="slds-cell-wrap">Object relationship</td><td class="slds-cell-wrap">Person Account to Account</td></tr><tr class=""><td class="slds-cell-wrap">Card-Page Relationship</td><td class="slds-cell-wrap">Direct</td></tr><tr class=""><td class="slds-cell-wrap">Object containing the principal information</td><td class="slds-cell-wrap">Healthcare Practitioner Facility</td></tr><tr class=""><td class="slds-cell-wrap">Source Object</td><td class="slds-cell-wrap">PractitionerId</td></tr></tbody></table>

Which other practitioners work with this practitioner?

In this example, practitioners are modeled as person accounts.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">Displaying On</td><td class="slds-cell-wrap">Person Account page</td></tr><tr class=""><td class="slds-cell-wrap">Object relationship</td><td class="slds-cell-wrap">Person Account to Person Account</td></tr><tr class=""><td class="slds-cell-wrap">Card-Page Relationship</td><td class="slds-cell-wrap">Direct</td></tr><tr class=""><td class="slds-cell-wrap">Object containing the principal information</td><td class="slds-cell-wrap">Contact Contact Relationship</td></tr><tr class=""><td class="slds-cell-wrap">Source Object</td><td class="slds-cell-wrap">ContactId</td></tr></tbody></table>

Which staff members work with this practitioner? (Person Account to Contact)

In this example, practitioners are modeled as person accounts and staff members are modeled as contacts.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">Displaying On</td><td class="slds-cell-wrap">Person Account page</td></tr><tr class=""><td class="slds-cell-wrap">Object relationship</td><td class="slds-cell-wrap">Person Account to Contact</td></tr><tr class=""><td class="slds-cell-wrap">Card-Page Relationship</td><td class="slds-cell-wrap">Direct</td></tr><tr class=""><td class="slds-cell-wrap">Object containing the principal information</td><td class="slds-cell-wrap">Contact Contact Relationship</td></tr><tr class=""><td class="slds-cell-wrap">Source Object</td><td class="slds-cell-wrap">ContactId</td></tr></tbody></table>

Which staff members work with this practitioner? (Contact to Contact)

In this example, both the practitioner and the staff member are modeled as contacts.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">Displaying On</td><td class="slds-cell-wrap">Contact page</td></tr><tr class=""><td class="slds-cell-wrap">Object relationship</td><td class="slds-cell-wrap">Contact to Contact</td></tr><tr class=""><td class="slds-cell-wrap">Card-Page Relationship</td><td class="slds-cell-wrap">Direct</td></tr><tr class=""><td class="slds-cell-wrap">Object containing the principal information</td><td class="slds-cell-wrap">Contact Contact Relationship</td></tr><tr class=""><td class="slds-cell-wrap">Source Object</td><td class="slds-cell-wrap">ContactId</td></tr></tbody></table>

Which practitioners work with this staff member?

In this example, the practitioner is represented by a person account and the staff member is a contact.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">Displaying On</td><td class="slds-cell-wrap">Contact page</td></tr><tr class=""><td class="slds-cell-wrap">Object relationship</td><td class="slds-cell-wrap">Contact to Person Account</td></tr><tr class=""><td class="slds-cell-wrap">Card-Page Relationship</td><td class="slds-cell-wrap">Direct</td></tr><tr class=""><td class="slds-cell-wrap">Object containing the principal information</td><td class="slds-cell-wrap">Contact Contact Relationship</td></tr><tr class=""><td class="slds-cell-wrap">Source Object</td><td class="slds-cell-wrap">ContactId</td></tr></tbody></table>