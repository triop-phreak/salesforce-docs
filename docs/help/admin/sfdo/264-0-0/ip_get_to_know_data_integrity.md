---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc72a9def0f38466697cca99ae7449384807029b1660ea5600c28708b8236006
title: Prepare Your Data for Success
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ip_get_to_know_data_integrity.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ip_get_to_know_data_integrity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40536d1ab5c14370fd591e0183693028b3ebb081a872d9ebac29912de025a4e1
description: With Data Integrity, schedule updates to make sure that all existing and new additions to your database stay clean. Set up rules to find duplicates, then view and merge those duplicates with a few clicks.
products:
  - Nonprofit
release: "264"
---
# Prepare Your Data for Success

With Data Integrity, schedule updates to make sure that all existing and new additions to your database stay clean. Set up rules to find duplicates, then view and merge those duplicates with a few clicks.

To learn more about Data Integrity, we’d like to introduce you to Max Bristol, a development associate at SF Scholars. SF Scholars is a nonprofit organization that promotes social and economic equity through educational enrichment and college readiness programs. Both Max and SF Scholars are fictional, but we think you’ll relate to their challenges.

Max manages a large database with hundreds of thousands of supporters. He has to manage multiple third party vendors to ensure that addresses are standardized, capture address changes when constituents move, and catch duplicates. There are a lot of duplicates! Max also has to make sure all of the third party updates make their way back to Salesforce. Max sometimes felt overwhelmed with the tedious task of keeping constituent information up-to-date.

Max now uses Data Integrity to help his organization streamline and automate data management processes by improving the quality of constituent information. Data Integrity gives him the ability to:

- [Standardize global address](https://help.salesforce.com/s/articleView?id=sfdo.ip_about_address_stand.htm&release=264.0.0&type=5 "Incorrectly formatted addresses are costly and can lead to undeliverable mail. Address standardization in Data Integrity helps you avoid incorrectly formatted addresses by making updates based on the specific standards of your locale's postal authority. This includes city names, street abbreviations, and more.") to ensure constituent addresses follow the postal service standards for a specific locale. This includes a region's city names, street abbreviations, and more.
- Update constituent information by leveraging data in the USPS [National Change of Address (NCOA)](https://help.salesforce.com/s/articleView?id=sfdo.ip_set_up_ncoa.htm&release=264.0.0&type=5 "Set up your Melissa Data SmartMover license for US or Canadian addresses. Similarly, set up your contract with Data8 for UK addresses.") database.
- Use [contact management tools](https://help.salesforce.com/s/articleView?id=sfdo.ip_about_managing_duplicate_contacts.htm&release=264.0.0&type=5 "Contact Merge in Data Integrity makes it easy to find and merge duplicate Contacts in Salesforce.") to find and merge duplicate Contacts in Salesforce using Contact Merge and Duplicate Jobs.
- Use [Contact Standardization](https://help.salesforce.com/s/articleView?id=sfdo.ip_standardize_contacts.htm&release=264.0.0&type=5 "Learn how you can update data about your Contacts with scheduled updates. Manage contact standardization update results and learn about error handling.") to ensure that you have validated communication methods as well as updates for deceased status and planned giving to increase efficiency for marketing outreach and planned giving.

Using Data Integrity Max can schedule updates to make sure that all existing and new additions to the database stay clean. He can also set up rules to find duplicates, then view and merge those duplicates with just a few clicks.

Max is back to volunteering for social and economic equity. He now has time to spare with the hours saved using Data Integrity!