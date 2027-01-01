---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ecea9640f4efaa95677b3676526aff4dabd6b47c3de746ac74e7d9404f8de7c
title: Migrating Translation Data Across Salesforce Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_migrating_translation_data_across_salesforce_orgs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_migrating_translation_data_across_salesforce_orgs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 873b18cd427df9eef9bd318cbea4d7a4cb28d0636aa168a85b489c07537900ee
description: CPQ can identify Vlocity and Salesforce objects and their fields used by the Shared Catalog (EPC) for values that can be translated using the UI.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Migrating Translation Data Across Salesforce Orgs

CPQ can identify Vlocity and Salesforce objects and their fields used by the Shared Catalog (EPC) for values that can be translated using the UI.

The Vlocity Build tool enables you to migrate product data with translations from one environment to another, for example, from a development environment to a test environment, assuming standardized environments and the same version. The Vlocity Build tool also enables you to migrate product data with translations from older versions of Salesforce+Vlocity CME environments to new versions of Salesforce+Vlocity CME environments.

There is also support for Product API methods (GET) to query by a specific language, and support for validation of product data translations for completeness and consistency, for example, an export of all picklist data. You can use data packs to transfer String data and String Translation data from one org to another.

Customers can use Data Mapper (field implementation) to import translations from legacy systems.