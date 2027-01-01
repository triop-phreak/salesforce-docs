---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d6d7cadee19697f76e177ebb79bb6e659f6b2020dca1a21ac477543a2b9db49
title: Provider Network Management Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_pnm_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_pnm_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80ee81b82cfcd418863b9b6838d944c49849ee55cc9b83c41ea5ed64dc87f92b
description: The provider network management data model provides standard objects and record types for provider data. This data includes the provider application, credentialing, and contract payment terms.
products:
  - Health
release: "264"
---
# Provider Network Management Data Model

The provider network management data model provides standard objects and record types for provider data. This data includes the provider application, credentialing, and contract payment terms.

With Provider Network Management in Health Cloud, providers can apply to join a network. Credentialing specialists can then validate information such as the education qualifications, certifications, and employment history to enroll providers into the network. Contracting specialists can then define appropriate payment terms for contracts associated with provider networks.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Provider Network Management is available in Enterprise and Unlimited editions of Health Cloud provisioned with the Health Cloud Provider Network Management Add-On license.

The provider network management data model includes standard objects and record types on standard objects. You can use these objects to model your organization’s workflows as you manage provider application and credentialing data.

Provider Network Management includes these objects:

Application Case

A junction object that associates a case with a provider’s application.

Bundled Care Fee Agreement

Represents the payment terms for contracts of Bundled Care Fee Agreement.

Business License

Represents the licenses of a provider applying for enrollment.

Capitation Care Fee Agreement

Represents the payment terms for contracts of Capitation Care Fee Agreement type.

Care Fee Schedule Item

Represents procedure level fees for a fee schedule definition.

Care Provider Adverse Action

Represents any adverse actions against the provider, such as malpractice lawsuits or revoked licenses.

Care Specialty Taxonomy

Represents a static list of specialty taxonomy codes.

Care Taxonomy

Represents a static list of taxonomy codes.

Case Related File

Represents the details of a file attached to a case, such as file properties, file processing details, and other additional relevant information.

Categorized Care Fee Agreement

Represents the payment terms for contracts of Categorized Care Fee Agreement type.

Contract Payment Agreement

Represents information about the contract payment agreement associated with a contract.

Fee Schedule Definition

Represents fee schedule information for contracts of Standard Care Fee Agreement type.

Healthcare Facility Network

Represents the network a facility is a part of, and the providers at that facility within the network.

Healthcare Payer Network

Represents different networks in your organization.

Individual Application

Represents an application form submitted by a provider.

Insurance Policy

Represents the type of insurance policy associated with the provider.

Percentile Based Care Fee Agreement

Represents the payment terms for contracts of Percentile Based Care Fee Agreement type.

Person Education

Represents information about educational qualifications of a provider applying for enrollment.

Person Employment

Represents information about employment history of a provider applying for enrollment.

Preventive Care Fee Agreement

Represents the payment terms for contracts of Preventive Care Fee Agreement type.

Provider Network Contract

Represents a network participation bound by a contract.

Provider Network Tier

Represents the tier a network belongs to.

Shared Saving Payment Agreement

Represents the payment terms for contracts of Shared Saving Payment Agreement type.

Standard Care Fee Agreement

Represents the payment terms for contracts of Standard Care Fee Agreement type.

For detailed data model documentation, see the [Health Cloud Developer Guide: Provider Network Management](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_pnm_data_model.htm).

#### See Also

- [How Provider Network Management Works](https://help.salesforce.com/s/articleView?id=ind.admin_pnm_how_it_works.htm&release=264.0.0&type=5 "Provider Network Management in Health Cloud enables payers and provider groups to easily enroll providers, construct effective provider networks, and retain top healthcare talent. Provider Network Management streamlines provider enrollment and supports a range of contract types, network models, and provider relationships.")
- [Provider Enrollment](https://help.salesforce.com/s/articleView?id=ind.admin_pnm_includes.htm&release=264.0.0&type=5 "Provider Network Management reduces provider onboarding time with an efficient registration, recruitment, credentialing, and verification experience. It also increases provider engagement and satisfaction, and improves payer operational efficiency.")