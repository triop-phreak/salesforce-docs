---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75b8c4876b3cdeb759677d0a2291a82f6818fce64bb7519a30d9f8d91ac7ec77
title: Grantmaking Data Model
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/grantmaking-dev/guides/npc-grant-budget-data-model.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/npc-grant-budget-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1044951cd0f6f2949c7891cfd127885185f19f53b97874158b963343d5d85a5
products:
  - Public Sector
---

# Grantmaking Data Model

Learn about the objects and relationships within the Grantmaking data model.

| Required Editions                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------- |
| Available in: Lightning Experience                                                                                  |
| Available in: **Enterprise**, **Performance**, and **Unlimited** Editions in Nonprofit Cloud for Grantmaking        |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions in Public Sector Solutions |

The Grantmaking data model provides a set of objects and fields that you can use to store and manage information about grants you award.

In Spring '26 a new Grantmaking data model that uses Application Form objects was introduced. The pre-existing Grantmaking data model that uses Individual Application and related objects remains available. You can use either the Application Form object or the Individual Application object to track applications, however, Individual Application won't receive future platform enhancements.

![Objects used for Grantmaking (Application Form) Data Model](https://developer.salesforce.com/docs/media/shared/pss_data_model_Grantmaking_ApplicationForm_266.png)

These objects are unique to the Grantmaking Application Form data model: Applicant, Application Form, Application Form Evaluation, Application Form Evaluation Participant, Application Form Evaluation Section, Application Form Participant, Application Form Relation, Intake Form Section, and Intake Form Section Participant.

![Objects used for Grantmaking (individual Application) Data Model](https://developer.salesforce.com/docs/media/shared/psc_data_model_Grantmaking_IndividualApplication_262.png)

These objects are unique to the Grantmaking Individual Application Form data model: Individual Application, Individual Application Participant, Individual Application Task, Individual Application Task Participant, Application Record Type Configuration, and Application Review.

For more details and a larger image, visit the [Data Model Gallery](https://developer.salesforce.com/docs/platform/data-models/guide/grantmaking.html).
