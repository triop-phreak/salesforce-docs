---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 019a392c243b39bb233c2dc9aa97724295c6bf3d3994c03b85310b426caf17ad
title: DomainType Enum
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_enum_System_DomainType.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_System_DomainType.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e309e19c55766a1ded85729a4c3b3c552e990918291d37fb08df1e69fae2ee8
description: Specifies the domain type for a System.Domain.
---
# DomainType Enum

Specifies the domain type for a [System.Domain](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_Domain.htm#apex_class_System_Domain "Represents an existing domain hosted by Salesforce that serves the org or its content. Contains methods to obtain information about these domains, such as the domain type, My Domain name, and sandbox name.").

## Usage

Use the DomainType enum to obtain the type of a domain parsed through the [System.DomainParser](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_System_DomainParser.htm#apex_class_System_DomainParser "Use the DomainParser class to parse a domain that Salesforce hosts for the org and extract information about the domain.") class.

## Enum Values

The following are the values of the System.DomainType enum. These values only apply to Salesforce-hosted domains.

| Value | Description |
| --- | --- |
| CMS\_DOMAIN | Content Management System (CMS) public channel domains. |
| CONTENT\_DOMAIN | Domains that serve content (files) stored in Salesforce. |
| CUSTOMER\_360\_ADMIN\_DOMAIN | Customer 360 Data Manager domains. |
| CUSTOMER\_360\_DOMAIN | Customer 360 Data Manager Admin domains. |
| EXPERIENCE\_CLOUD\_SITES\_BUILDER\_DOMAIN | Experience Builder for Experience Cloud sites domains. |
| EXPERIENCE\_CLOUD\_SITES\_DOMAIN | Salesforce-hosted domains that serve Experience Cloud sites. |
| EXPERIENCE\_CLOUD\_SITES\_LIVE\_PREVIEW\_DOMAIN | Experience Builder Live Preview domains. |
| EXPERIENCE\_CLOUD\_SITES\_PREVIEW\_DOMAIN | Experience Builder Preview domains. |
| LIGHTNING\_CONTAINER\_COMPONENT\_DOMAIN | Lightning Container Component domains. |
| LIGHTNING\_DOMAIN | Domains that serve Lighting pages. |
| ORG\_MY\_DOMAIN | My Domain login domains. |
| SALESFORCE\_SITES\_DOMAIN | Salesforce-hosted domains that serve Salesforce Sites. |
| SETUP\_DOMAIN | The Salesforce-hosted domain that serves Setup pages. |
| VISUALFORCE\_DOMAIN | Domains that serve Visualforce pages. |