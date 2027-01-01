---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 229444f5b556173977298e1d511147650ca85b0dc528cb9bf177f885b9a68b2b
title: Supporting Clinical Data in Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_clinical_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_clinical_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6bbc9f369f734de1817534f2bc1d628d3b8e18a781e48b300c56910724cb6bf
description: Clinical data that comes from EHR or other clinical systems is critical to the planning, execution, and management of coordinated care plans for patients. Clinical data can be integrated with Salesforce using several standard APIs to map messages from EHR systems into Health Cloud objects and fields.
products:
  - Health
release: "264"
---
# Supporting Clinical Data in Health Cloud

Clinical data that comes from EHR or other clinical systems is critical to the planning, execution, and management of coordinated care plans for patients. Clinical data can be integrated with Salesforce using several standard APIs to map messages from EHR systems into Health Cloud objects and fields.

The Clinical data model is built to align with the Fast Healthcare Interoperability Resources (FHIR) specification. This data model supports easier and more straightforward clinical data integration from other source systems. When devising an implementation strategy, you or your integration partner map messages from the electronic health records system to the correct Health Cloud object.

Health Cloud uses the following standard objects to manage patient data.

Account

In Health Cloud, the account record for a patient is a person account, not an account representing a business or an organization. Contacts and accounts that represent caregivers or external healthcare providers are associated with the account through the patient care plan (case record).

Contact

In the Salesforce data model, contacts are the people associated with the patient, such as family members and specialists who are outside of your organization. A contact must be related to an account. When you set up and use Salesforce Experience Cloud, the Contact object supports communication within the private patient site. Care team members are added as either external contacts without site access or as Salesforce users _and_ contacts, which give them access to the patient site.

User

Health Cloud includes internal Salesforce users and Experience Cloud users. Each user type has different access to records and functions. Internal users have access to patient data, when granted. Experience Cloud users don’t have access to patient data.

Case

In Health Cloud, the care plan a record type of Case. The case permission controls access to the elements of the care plan, to the care team (Case Team), and to the communication within the patient’s Experience site. All care team members are associated with the patient’s contact record through the Case object.

Problem Definition

Represents clinical or non-clinical health issues that a care plan must address.

Goal Assignment

Represents the intended objectives of carrying out a care plan.

Task

Represents an activity, such as making a phone call, completing a survey, attending a medical appointment, or other to-do items. Tasks can be directly related to a goal or problem on the care plan, or even directly to the care plan itself.

Standard objects in the Clinical data model

These standard objects hold patient data that comes from external EHR source systems. For example, `HealthCondition` represents detailed information about conditions, problems, and diagnoses recognized by a clinician. Objects in this data model are built to align with FHIR R4, specifically FHIR v4.0.1.

#### See Also

- [Deliver Collaborative, Connected Patient Care with Health Cloud](https://help.salesforce.com/articleView?id=health1.htm&language=en_US)
- [Developer Guide: Clinical Data Model](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_clinical_data_model.htm)
- [Developer Guide: Working With Electronic Health Records](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hl7.htm)