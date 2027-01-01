---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2d83a9dca22fee693f28c39c5f4eebab39c5b475fc5987aabde392b2467bbf3
title: Related Object Fields in Omnistudio Data Mapper Turbo Extracts (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_related_object_fields_in_dataraptor_turbo_extracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_related_object_fields_in_dataraptor_turbo_extracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3dd724b51a64098cba8d6b37c2bfd0197fd670c0340b732a89e77007d625640e
description: For the managed package runtime, although a Data Mapper Turbo Extract retrieves from a single object type, you can select specific fields in related objects.
products:
  - Omnistudio
release: "264"
---
# Related Object Fields in Omnistudio Data Mapper Turbo Extracts (Managed Package)

For the managed package runtime, although a Data Mapper Turbo Extract retrieves from a single object type, you can select specific fields in related objects.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

For more information about relationship names and other relevant topics, see [Relationship Queries](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_relationships.htm) in Salesforce Help. Data Mappers support only child-to-parent relationship queries.

When you click the Related Objects dropdown list, relationships to other objects appear, for example:

![Selecting Account lists Account relationships.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/ro_level1.png)

If you select one of those relationships and click the list again, second-level relationships to other objects appear, for example:

![Selecting Account.CreatedBy lists relationships to objects that represent people who create Accounts.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/ro_level2.png)

You can traverse up to five relationship levels.

To back up a level, click the list and select the previous level, for example:

![Select Account again to return to the list of Account relationships.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/ro_uplevel.png)

After you’ve selected a relationship with another object, fields in that object appear in the left field-selection list. You can enter a search value and move the fields to the right list as you would the base object fields.