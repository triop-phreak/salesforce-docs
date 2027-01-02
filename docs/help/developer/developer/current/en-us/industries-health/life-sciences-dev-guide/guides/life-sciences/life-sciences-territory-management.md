---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e81176e7acfbbf706f916bb3a822c1c13cc30526a87b8a46391ffbd4790fcde
title: Territory Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/life-sciences-territory-management.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-territory-management.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30a14caacbc2eab4cad7e796cacd899340078465c1cf31996ce8d8f41d24c305
products:
  - Life Sciences
---

{% include "../../../shared/partials/resource-lsc-customer-engagement-lists.md" %}

# Territory Management

Territory Management supports strategically organizing territories and aligning healthcare providers (HCPs) and healthcare organizations (HCOs) to territories. Use Territory Management to optimize resource allocation and improve engagement with HCPs/HCOs. Life Sciences Cloud enables industry-specific territory management features that are integrated with Salesforce Enterprise Territory Management.

Additional territory-related objects capture territory or user downtime as well as assignments of document templates to territories for use in business activities like emails and invitations.

## Territory Alignment

Territory Alignment provides for efficient distribution of Healthcare Providers (HCPs) and Healthcare Organizations (HCOs) among an organization’s territories. Assign users to territories and align accounts to territories. HCPs and HCOs can be aligned to territories through various alignment rules such as explicit customer alignment, geographical alignment, and affiliation alignment. Life Sciences Cloud jobs process the alignment rules to generate territory alignments including the sharing of account-related data with users and creation of provider account territory info records.

![Territory Alignment entity relationship diagram](https://developer.salesforce.com/media/life-sciences-dev-guide/lsc_territory_management_territory_alignment.png)

For more details and a larger image, visit the [Data Model Gallery](https://developer.salesforce.com/docs/platform/data-models/guide/territory-mgmt-alignment.html).

## Territory Content Template Assignment

Territory Content Template Assignments store a link between a territory and a template such as email templates or other documents, enable the assignment of relevant content to specific territories.

![Territory Content Template Assignment entity relationship diagram](https://developer.salesforce.com/media/life-sciences-dev-guide/lsc_territory_content_template_assignment_data_model.png)

For more details and a larger image, visit the [Data Model Gallery](https://developer.salesforce.com/docs/platform/data-models/guide/territory-mgmt-territory-content-template-assignment.html).

## Territory User Downtime

Enable users to log and manage time away from their assigned territories. Track time spent that's not directly related to customer-facing activities. Sales representatives can block off time during normal business hours for various reasons, such as vacation, sick days, and trainings. Configure overlapping rules for different types of time-off territory events to prevent scheduling conflicts.

![Territory User Downtime entity relationship diagram](https://developer.salesforce.com/media/life-sciences-dev-guide/lsc_territory_user_downtime_data_model.png)

For more details and a larger image, visit the [Data Model Gallery](https://developer.salesforce.com/docs/platform/data-models/guide/territory-mgmt-user-downtime.html).

## Territory Management Objects in Life Sciences Customer Engagement

{{ resource-lsc-customer-engagement-lists-territory-management }}

To learn more about all objects used in Life Sciences, see [Life Sciences Objects](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm).

**See Also**

- [_Object Reference for the Salesforce Platform_: Territory2](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_territory2.htm)
- [_Object Reference for the Salesforce Platform_: ProviderAcctTerritoryInfo](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-provideracctterritoryinfo.md)
