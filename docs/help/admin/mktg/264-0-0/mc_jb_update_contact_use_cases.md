---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32876a0c5cf75f270f76e5abeb275fcb552dcf7ed9eab1efdbb4f277674a22bc
title: Update Contact Activity Use Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_update_contact_use_cases.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_update_contact_use_cases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eadc9a0a6cec08a4cda3f56689509f50dd5397c2c17c3081b66622a387393f04
description: Review two common use cases for the Update Contact activity in Journey Builder.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Update Contact Activity Use Cases

Review two common use cases for the Update Contact activity in Journey Builder.

## NTO Loyalty Level Updates

NTO wants to reward customers who stick with them through the years. To set up a rewards program, NTO gives each customer a loyalty level: bronze, silver, or gold. After each customer’s first purchase, their loyalty level attribute is empty. Customers who remain in NTO’s rewards program for one year without opting out are automatically upgraded to bronze status using the update contact activity.

To update each customer’s loyalty program level, NTO configures their customer journey by placing an update contact activity after a Wait Until Attribute activity. NTO sets the Wait Until Attribute activity to use a Date-Based Attribute and selects the JoinDate attribute. NTO then sets the wait interval as 12 months after each contact’s join date.

After setting up the Wait Until Attribute activity, NTO selects the CustomerLoyalty data extension in the update contact activity. NTO selects the Loyalty attribute from the CustomerLoyalty data extension and types in Bronze as the value to add. The Loyalty attribute is thus updated one year after a customer makes a purchase.

## Vaccination Status Updates

A healthcare provider tracks each patient’s vaccine status for each year. Patients enter a new care journey each year, which kicks off when their first appointment ends. When a patient has their first appointment of the year, the provider typically vaccinates the patient.

As the healthcare provider’s marketer builds the annual journey, they choose a data extension that includes information about each patient as their entry source. This data extension is linked to an Appointments data extension that includes a LastAppointment attribute and a VaccinationDate attribute. Patients are admitted to the journey each year. The healthcare provider wants to update the Appointments data extension with vaccination status when each patient’s LastAppointment attribute value equals today’s date.

To ensure that each patient’s vaccination status is kept up to date, the marketer places an update contact activity first in the journey. In the activity, the marketer selects the entry source data extension, then chooses the VaccinationDate attribute. The marketer then sets the value by selecting **Use current time**. As configured, this journey keeps each patient’s vaccination status up to date.