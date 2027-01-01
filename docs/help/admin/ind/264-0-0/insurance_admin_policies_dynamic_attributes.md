---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1aa56b192b9577679257ccac9b620a3db0c6d7f070a7a99a30fb093a0cb0c5c5
title: Insurance Policy Dynamic Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_policies_dynamic_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_policies_dynamic_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2bd122da0db5a61c0a988fc1ba98cc81080861b75816f042542fcc4d0974cd64
description: Explore how dynamic attributes store values and how you query them with supported filters.
products:
  - Insurance
release: "264"
---
# Insurance Policy Dynamic Attributes

Explore how dynamic attributes store values and how you query them with supported filters.

Use the virtual entities InsurancePolicyAttribute, InsPolicyCoverageAttribute, InsPolicyParticipantAttr, and InsPolicyAssetAttribute to store attribute data for insurance policies, coverages, participants, and assets. Policy creation automatically generates attribute records when you use a Digital Insurance license.

## Considerations and Limitations

Keep these considerations in mind when querying these dynamic attributes.

- Use InsurancePolicyId, PolicyCoverageId, PolicyParticipantId, or PolicyAssetId to filter results.
- Use the supported operators =, !=, or LIKE.
- Avoid filtering records based on CreatedDate or LastModifiedDate, because those queries don’t return results.

## Example Queries

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example

Supported

`SELECT Id, AttributeValue FROM InsurancePolicyAttribute WHERE InsurancePolicyId = 'a1B5f00000XYZ123'`

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example

Unsupported

`SELECT Id FROM InsPolicyCoverageAttribute WHERE LastModifiedDate = TODAY`

#### See Also

- [Insurance Policy Coverage Attribute](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_inspolicycoverageattribute.htm)
- [Insurance Policy Attribute](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_insurancepolicyattribute.htm)
- [Insurance Policy Participant Attribute](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_inspolicyparticipantattr.htm)
- [Insurance Policy Asset Attribute](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_inspolicyassetattribute.htm)