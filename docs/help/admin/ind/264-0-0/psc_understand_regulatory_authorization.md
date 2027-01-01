---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 631930f0450b725e3dd061c193128ce5c9d4f35c66a75a3c77f7681ec9b8c3b8
title: Understand Regulatory Compliance in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_understand_regulatory_authorization.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_understand_regulatory_authorization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd9cef940db78d3459bf42242de4c50512eae28b1b4d4617a3b182be532ab33e
description: Learn about the regulatory objects that support licensing and permitting.
products:
  - Public Sector
release: "264"
---
# Understand Regulatory Compliance in Public Sector

Learn about the regulatory objects that support licensing and permitting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Regulatory Authorization Model

Government agencies issue licenses and permits to ensure that businesses and individuals adhere to the legal and regulatory requirements that pertain to the activities they perform. Public Sector provides a comprehensive regulatory framework that defines all of the compliance standards related to licenses and permits for the industries and constituents that you serve. You can also set up compliance standards and assessment measures for inspections that aren’t associated with a license or permit, such as code enforcement inspections.

The regulatory compliance framework includes the departments or agencies responsible for monitoring compliance, the regulatory codes that outline the specific compliance requirements, and the criteria that inspectors and reviewers use to assess compliance and report noncompliance.

## Regulatory Authorization Objects

Use these objects to set up your regulatory framework.

Regulatory Authority

Represents the issuing agency or department that defines and enforces regulatory requirements for a category of licenses, permits, and/or independent inspections.

Regulatory Authorization Type

Represents a license or permit required for a specific business type.

Business Type

Defines a category of a business and the types of activities it performs.

Business Regulatory Authorization Type

Maps a regulatory authorization type to a business type.

Business Regulatory Authorization Type Dependency

Defines a dependency relationship between multiple business regulatory authorization types and the order in which they’re issued.

Regulatory Code

Defines a specific standard of compliance established by the regulatory authority.

Business License Application

Stores applicant information related to a request for a business license, including the relevant business type and regulatory authorization type.

Individual Application

Stores information related to an applicant’s request for a license or permit.

Regulatory Code Assessment Indicator

Defines a specific measure that inspectors use to assess compliance with a regulatory code.

Regulatory Transaction Fee

Represents a fee associated with a regulatory action, such as an application fee, inspection fee, or fee resulting from a violation.

Regulatory Transaction Fee Item

Contains information about a regulatory transaction fee.

#### See Also

- [Application and Authorization Data Model](https://developer.salesforce.com/docs/atlas.en-us.246.0.psc_api.meta/psc_api/psc_data_model_application_authorization.htm)
- [Configure Regulatory Authorizations in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_configure_license_authorization.htm&release=264.0.0&type=5 "Configure regulatory authorities and authorization types for the licenses and permits that your agencies issue to businesses and individual constituents.")
- [Regulatory Area, Fees, and Enforcement Data Model](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/psc_data_model_regulatory_area_fees_enforcement.htm)