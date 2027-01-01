---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3c0dc62e980f7dc802b442f7c37beb7716c3bf48e876de9f82f9fdd1ab558e6
title: Ground Agents on Uploaded Files in Seconds Without Using Data 360 Credits (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_einstein_data_library_express.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_data_library_express.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 553cbf49d5b335b7f163933a61b2a3a6e9a9c621eb0bd9dda26063784293d1bd
description: Agentforce now offers Data Library Express, which creates a library from your uploaded files in seconds and doesn't consume Data 360 credits. Add multiple express libraries to your agent to fine-tune its grounding context and deliver more accurate answers. Choose Data Library Express for PDF, HTML, text, and Markdown files whose key information is in text rather than in images, when all the files in the library total less than 100 MB.
products:
  - Cross Cloud
release: "264"
---
# Ground Agents on Uploaded Files in Seconds Without Using Data 360 Credits (Beta)

Agentforce now offers Data Library Express, which creates a library from your uploaded files in seconds and doesn't consume Data 360 credits. Add multiple express libraries to your agent to fine-tune its grounding context and deliver more accurate answers. Choose Data Library Express for PDF, HTML, text, and Markdown files whose key information is in text rather than in images, when all the files in the library total less than 100 MB.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with the Einstein for Sales, Einstein for Platform, or Einstein for Service add-on.

**When:** This functionality is available on a rolling basis in Salesforce orgs upgraded to Winter '27 starting the week of November 16, 2026.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note

Data Library Express is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](http://salesforce.com) or a written Unified Pilot Agreement if executed by Customer. Use of this beta service is at the Customer's sole discretion.

Choose the right library type for your agent:

- An express library processes only text and doesn't read images. Choose an express library when the key information in your files is in text and all the files in the library total less than 100 MB. You can add multiple express library to an agent.
- A data library uses Data 360 to ground agents on larger libraries and to interpret information in complex images. Choose a data library when critical details are in images or graphics, when you need to fine-tune the information retrieval, or when all the files in the library total 100 MB or more. You can add only one data library to an agent.

**How:** When you add files as a data source to a data library, select **Express Library** to create a retriever action that wraps your express library. Then, select the files to add to your express library.

#### See Also

- [_Salesforce Help_: What Are Express Libraries? (Beta)](https://help.salesforce.com/s/articleView?id=ai.data_library_express_learn_about.htm&type=5&language=en_US)