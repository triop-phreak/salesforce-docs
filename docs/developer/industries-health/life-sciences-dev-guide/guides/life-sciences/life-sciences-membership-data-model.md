---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0235860aef6799e8538d9e5689570f5209e75f40a6b402ef9138c0771f46032f
title: Health Insurance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/life-sciences-membership-data-model.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/life-sciences-membership-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5320b09126060645e7997dc19c84da67297c1cd30475aa85fbf66ecaa345bd1
products:
  - Life Sciences
---

# Health Insurance

The health insurance data model provides objects for managing the ways care is paid for. It represents information about participants such as employment, insurance coverage, and dependents. You can manage details of the benefits provided by plans to members and treatment preauthorization requests made by members or providers.

The health insurance data model includes standard objects and record types. You need the Health Cloud Starter permission set to create, edit, and delete records in the data model.

To learn more about the standard objects used in this data model, refer [Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm).

-   **[Purchaser Group](https://developer.salesforce.com/docs/health-cloud-dev-guide/guides/healthcare-api/health-purchaser-group.md)**  


    A purchaser group is a subset of the purchaser. For example, your company may have individual employee groups in different regions of the country. Each purchaser group can have separate options for insurance plans.

-   **[Purchaser Group Member Association](https://developer.salesforce.com/docs/health-cloud-dev-guide/guides/healthcare-api/health-purchaser-group-member-association.md)**  


    An association that records the members who belong to a purchaser group. This association is represented by records on the AccountContactRelation object.


