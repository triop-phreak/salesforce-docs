---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0f73b423917b43c9a69a18f6bdedda12ed7c61d4f4a11915f8f2b1c54f7de16
title: Mark an Address as Undeliverable
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_mark_undeliverable.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_mark_undeliverable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1069b5b216ad37ddf23c18a6870a57d438152b93837f7dfae01c4738a2a12f0
description: To remove bad addresses from your mailing lists, mark them as undeliverable.
products:
  - Nonprofit
release: "264"
---
# Mark an Address as Undeliverable

To remove bad addresses from your mailing lists, mark them as undeliverable.

- **[Overview](https://help.salesforce.com/s/articleView?id=sfdo.npsp_mark_undeliverable.htm&release=264.0.0&type=5)**  
    When you're notified of a bad address, mark it as undeliverable in NPSP.
- **[Mark an Address as Undeliverable](https://help.salesforce.com/s/articleView?id=sfdo.npsp_mark_undeliverable.htm&release=264.0.0&type=5)**  
    With address management, NPSP ensures that an edit to one record in a Household, including the Contacts, Address records, and Household Account, is copied to all the related records. So to update the Undeliverable address fields for all records in a Household, edit just one of the records.
- **[Filter Undeliverable Addresses in Reports](https://help.salesforce.com/s/articleView?id=sfdo.npsp_mark_undeliverable.htm&release=264.0.0&type=5)**  
    To exclude records that have an undeliverable address from your mailing lists, use a report filter.

## Overview

When you're notified of a bad address, mark it as undeliverable in NPSP.

Postal mail is an important channel for donor and constituent management. After sending out your appeals, gift acknowledgments, event invitations, and other written communications, sometimes some of them come back as undeliverable. Perhaps the address was incorrect, the donor's information was incomplete information, or the postal service simply can't deliver to the address that you gave.

When you're notified of a bad address, mark it as undeliverable in NPSP.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Want help keeping up with address changes when your constituents move? Explore [Insights Platform Data Integrity](https://help.salesforce.com/s/articleview?id=sfdo.insights_platform.htm) from Salesforce.org.

## Mark an Address as Undeliverable

With address management, NPSP ensures that an edit to one record in a Household, including the Contacts, Address records, and Household Account, is copied to all the related records. So to update the Undeliverable address fields for all records in a Household, edit just one of the records.

NPSP tracks undeliverable addresses using these fields:

- Undeliverable Mailing Address on the Contact object.
- Undeliverable Billing Address on the Account object.
- Undeliverable on the Address object.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_important.png)

Important If these fields aren't visible in your org, have your system administrator follow the instructions in [Configure Address Management](https://help.salesforce.com/s/articleView?id=sfdo.npsp_configure_addresses.htm&release=264.0.0&type=5 "Learn how to configure address management features including address verification, seasonal addresses, and bad address management.").

With address management, NPSP ensures that an edit to one record in a Household, including the Contacts, Address records, and Household Account, is copied to all the related records. So to update the Undeliverable address fields for all records in a Household, edit just one of the records.

To mark an address as undeliverable using a Contact record:

1. Locate the Contact record that you want to update.
2. Click **Edit**.
3. In Address Information, select **Undeliverable Mailing Address**.
4. Save the Contact.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note If a Contact record has the Address Override field selected, NPSP doesn’t change the Undeliverable Mailing Address field for that Contact. Learn more in [Override the Default Household Address for a Contact](https://help.salesforce.com/s/articleView?id=sfdo.npsp_override_the_default_address_for_a_contact.htm&release=264.0.0&type=5 "If you have a Contact who prefers to receive their individual mailings at a different address than the default Household address, you can accommodate them by setting an Address Override.").

## Filter Undeliverable Addresses in Reports

To exclude records that have an undeliverable address from your mailing lists, use a report filter.

1. Locate a report that you want to update.
2. Click **Edit**.
3. Click **Filters**.
4. In Add Filter, find and select **Undeliverable Mailing Address**.
5. Select **False**.
6. Click **Apply**.
7. Save the report.