---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: abb12bb79c7c542a0ecbfcacc0c4f6dd856de2731c6f0ccd3d2a8cc8f860d124
title: Account Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/life-sciences-account-management.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-account-management.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4e8b50a2cebf6a3decea3243342f92c60f3206e980dddd2bfc11fede5e20dcf
products:
  - Life Sciences
---

{% include "../../../shared/partials/resource-lsc-customer-engagement-lists.md" %}

# Account Management

Account Management in the Life Sciences industry is crucial for organizations to effectively manage their relationships with healthcare providers (HCPs) and healthcare organizations (HCOs). The profile information serves as a foundation for various operational activities within the organization, providing a comprehensive view of HCPs and HCOs including their contact and social network details, specialties, affiliations, business licenses, ratings to segment and categorize HCPs and HCOs, as well as territory and product, and team-specific details. Life Sciences Cloud extends the Salesforce Core Account data model allowing organizations to create a holistic view of their customers providing up-to-date information in support of their business priorities.

![Account Management entity relationship diagram](https://developer.salesforce.com/media/life-sciences-dev-guide/lsc_acctmgmt.png)

For more details and a larger image, visit the [Data Model Gallery](https://developer.salesforce.com/docs/platform/data-models/guide/account-management.html).

## Account Management Objects in Life Sciences Customer Engagement

{{ resource-lsc-customer-engagement-lists-account-management }}

To learn more about all objects used in Life Sciences, see [Life Sciences Objects](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm).

- **[Data Change Requests](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-data-change-requests.md)**


    With Data Change Requests, organizations can implement configurable data validation processes that are tailored to their specific business needs. Validate data changes by objects and fields and configure data changes by profile and record type. Data Change Requests support controlled data synchronization of externally managed data domains.

- **[Merge Management](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-merge-management.md)**


    Maintain the integrity of your healthcare provider and healthcare organization profile information with a configurable process that removes duplicated account data. Users can either manually merge or receive merge requests from external sources to consolidate into a single winning account and remove the losing account. This capability provides organizations with a single, accurate view of the HCPs and HCOs that they work with.

**See Also**

- [_Object Reference for the Salesforce Platform_: Account](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_account.htm)
- [_Object Reference for the Salesforce Platform_: ContactPointEmail](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contactpointemail.htm)
- [_Object Reference for the Salesforce Platform_: ContactPointPhone](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contactpointphone.htm)
- [_Object Reference for the Salesforce Platform_: HealthcareProviderSpecialty](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide/sforce_api_objects_healthcareproviderspecialty.htm)
- [_Object Reference for the Salesforce Platform_: CareSpecialty](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide/sforce_api_objects_carespecialty.htm)
- [_Object Reference for the Salesforce Platform_: GroupMember](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_groupmember.htm)
- [_Object Reference for the Salesforce Platform_: Group](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_group.htm)
- [Publications](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-publications.html)
