---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc9aeab5c219f772485d6fe39df95577f2e1047c2ac6f05a5ea63c6be04b9350
title: External Validation Requirements for Data Change Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_data_change_request_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_data_change_request_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08852c592816c109e9f7ecb0d16686ae5ea36288999d79043ba9e15c4069ead0
description: Prevent downstream OneKey rejections and rework by making sure your setup is aligned from the start. Before enabling external validation for data change requests, make sure your data model and integration mappings meet specific requirements.
products:
  - Life Sciences
release: "264"
---
# External Validation Requirements for Data Change Requests

Prevent downstream OneKey rejections and rework by making sure your setup is aligned from the start. Before enabling external validation for data change requests, make sure your data model and integration mappings meet specific requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Supported Operations

External validation via OneKey supports Create and Update operations. Delete operations aren't supported out of the box. If a delete request is submitted for external validation, the request is rejected before it reaches the external provider. Handle the delete operation through manual data governance processes or custom logic.

For the Create operation to succeed, follow this sequence:

- Create a business account. When creating a business account, make sure these objects and their respective fields are created: Account, ContactPointAddress, HealthcareProvider, and HealthcareProviderSpecialty.
- After it’s approved, create a person account associated with the business account. When creating a person account, make sure these objects and their respective fields are created: Account, ContactPointAddress, HealthcareProvider, HealthcareProviderSpecialty, and ProviderAffiliation.

## Minimum Data Threshold

To pass validation, records must meet specific minimum data threshold. If the minimum data threshold is not met, the data change request will be rejected before it reaches the external provider.

- A Person Account record must include at least one primary Provider Affiliation and one primary Healthcare Provider Specialty.
- A Business Account record must include at least one primary Healthcare Provider Specialty.

Only workplace-to-individual (Hard) affiliations are supported for Data Change Request syncing.

## Mandatory External Managed Fields

Mandatory External Managed Fields for the Create operation to succeed:

- Account: Name, Phone, Fax, PersonGender, PersonMobilePhone, and PersonBirthdate
- ContactPointAddress: Name and Address
- HealthcareProvider: Name, Status, ProfessionalTitle, TotalLicensedBeds, ProviderType, and ProviderClass
- HealthcareProviderSpecialty: Name and SpecialtyId
- ProviderAffiliation: Role, EffectiveStartDate, and EffectiveEndDate

## Integration and Mapping (MuleSoft)

- Picklist Alignment: Each picklist value in Salesforce must have a corresponding mapping in your MuleSoft transformation layer.
- Failure Risk: If a user selects a value in Salesforce that isn't mapped, the data change request will fail with a Missing Fields error, even if the field itself is populated.