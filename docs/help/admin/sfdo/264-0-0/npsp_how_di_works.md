---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb9b5879cc055476b8b0efbf74899749b06deab1b085adbd05fcec5c508868ec
title: How NPSP Data Importer Processes Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_how_di_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_how_di_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b883aa5ece4b800d729f2457f2a49766f13b5f1432b4b01104175dcf1ae2cc26
description: Use NPSP Data Importer for regular data import and custom integrations. It's also the engine that powers Gift Entry and Elevate.
products:
  - Nonprofit
release: "264"
---
# How NPSP Data Importer Processes Data

Use NPSP Data Importer for regular data import and custom integrations. It's also the engine that powers Gift Entry and Elevate.

The NPSP Data Importer, along with Advanced Mapping, provides the automation and logic that allows admins, developers, and Salesforce products to import constituent and donation data into the appropriate NPSP and standard Salesforce objects. Use NPSP Data Importer for regular data import and custom integrations. It's also the engine that powers Gift Entry and Elevate.

Here's a high-level summary of the process:

1. Admins, developers, or Salesforce products create NPSP Data Import records that contain constituent and donation data.
2. Admins, developers, or Salesforce products, process the NPSP Data Import records using NPSP Data Importer. The Advanced Mapping configuration determines how fields from the NPSP Data Import records map to the appropriate NPSP and standard Salesforce fields.
3. The NPSP Data Importer updates the NPSP Data Import records to show which records succeeded and which failed to generate the expected NPSP and standard Salesforce records.
4. Admins fix the errors on failed NPSP Data Import records and reprocess them with NPSP Data Importer.

Learn more about NPSP Data Importer in [How the Import Process Works](https://help.salesforce.com/s/articleView?id=sfdo.npsp_how_process_works.htm&release=264.0.0&type=5 "Find out more about the import process.") and Advanced Mapping in [Advanced Mapping Overview](https://help.salesforce.com/s/articleView?id=sfdo.npsp_adv_mapping_overview.htm&release=264.0.0&type=5 "Advanced Mapping gives you the flexibility to send data to most Salesforce objects related to Contacts, Accounts, and Opportunities.").

![NPSP Data Import flow diagram.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/npsp-di-workflow.png)

Let's look at an example of the NPSP Data Importer in action.

New Careers, a nonprofit organization, hosts free webinars to promote their job coaching program. New Careers wants to track attendance to measure the connection between webinar attendees and program enrollment.

New Careers uses Campaigns to track webinar details such as event title and date. They use the Attended Status on the Campaign Member object to track attendance.

An admin imports a spreadsheet with the following data into NPSP:

- Contact First Name
- Contact Last Name
- Contact Email
- Campaign Name (Winter 2021 Career Coaching Webinar)
- Campaign Member Status (Attended)

NPSP creates one NPSP Data Import record for each spreadsheet row. The admin processes these records using the NPSP Data Importer. During import, NPSP uses data from each NPSP Data Import record to create one Contact and one Campaign Member associated with the webinar Campaign. The Household Account model in NPSP also automatically creates a Household Account for each Contact. Additional NPSP logic prevents the creation of any duplicate records present in the import spreadsheet.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note To prevent duplicates, the NPSP Data Importer attempts to match incoming data with existing records. Learn more about matching settings and how to adjust them in [Configure NPSP Data Importer Options](https://help.salesforce.com/s/articleView?id=sfdo.npsp_configure_di_options.htm&release=264.0.0&type=5 "Customize and configure your NPSP Data Importer options for batch size and duplicate record matching.").

And just like that, the nonprofit admin is all done importing webinar attendees!

The NPSP Data Importer can do this and much more. If the webinar was a paid event, include ticket revenue information and fund allocations. You can even map NPSP Data Import records to your own custom objects with Advanced Mapping.