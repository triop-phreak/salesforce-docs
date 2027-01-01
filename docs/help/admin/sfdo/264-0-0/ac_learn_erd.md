---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6132be8a5086f31e6b5de73632cd1430ba248ff750524f31e444814cbb88c6af
title: Admissions Connect Entity Relationship Diagram
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ac_learn_erd.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ac_learn_erd.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b92b92219b192be9d349f76bf15ef50857beb35af60c1e54df0ad8b659011c76
description: Understand how objects relate to one another and how to get more information about the Admissions Connect data model.
products:
  - Education
release: "264"
---
# Admissions Connect Entity Relationship Diagram

Understand how objects relate to one another and how to get more information about the Admissions Connect data model.

The Education Data Architecture (EDA) is the framework for Admissions Connect’s data model. Admissions Connect allows the Application object from EDA to be associated to Application Reviews and the Salesforce standard Action Plan objects. Data from Salesforce, synced from your student information system (SIS) or imported from Common App, can be displayed in the Application Review record by the Admissions Connect components. Admissions Connect provides a single Contact record that can follow a person from suspect, prospect, and student.

Here’s the high-level overview of how the objects work together.

- Application Review records let you associate a single Application with multiple reviews.
- Action Plan Templates let you define different requirements for different types of applications.
- Document Checklist Items collect and display application documents, such as PDFs and images of transcripts, supplemental materials, IDs, or other items.
- Tasks collect and display application data, such as the applicant’s birth date or address.
- Application Material Type records specify the field set related to the Task in an Action Plan.
- Application Material Mapping records determine how the Action Plan Templates—your application requirements—display in relation to one another.
- Action Plans are created from your Action Plan Templates and are assigned to Applications to let admissions staff and applicants know what requirements must be completed and submitted.

Get familiar with the entity relationships and review the data model more closely using your favorite inspection tool, such as [Schema Builder](https://help.salesforce.com/articleview?id=schema_builder_working.htm).

[Admissions Connect Entity Relationship Diagram](https://sfdo-docs.s3-us-west-2.amazonaws.com/admissions_connect_erd.pdf) (in PDF format)

![Diagram of the Admissions Connect data architecture](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/admissions_connect/images/admissions_connect_erd.png)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/images/icon_tip.png)

Tip If you’re looking for an accessible version of the ERD, check out [Learn About Action Plans](https://help.salesforce.com/s/articleView?id=sfdo.ac_requirements_learn.htm&release=264.0.0&type=5 "Understand what Actions Plans are and how you can use them in Admissions Connect to define application requirements.") for a more detailed text explanation of the key Admissions Connect objects.