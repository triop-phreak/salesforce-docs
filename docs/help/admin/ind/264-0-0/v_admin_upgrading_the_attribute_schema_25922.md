---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ea0411f97d56069779e26a20594cb692ecc197a332cc1bb9677ec9d851b8226
title: Upgrading the Attribute Schema
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_upgrading_the_attribute_schema_25922.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_upgrading_the_attribute_schema_25922.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13df4757e5f4ecd9a1d8586083e966a95498b200c3bf38a3073cebc8f75e540a
description: After reviewing the Attribute Schema Upgrade ConsiderationsJSONAttribute v2 Schema Upgrade Considerations, choose one of the two upgrade options. The first option is recommended for orgs with smaller data sets that are able to have downtime while performing the upgrade. The second option is recommended for orgs that cannot have downtime while performing the upgrade.
products:
  - Communications Cloud
  - Media Cloud
  - Energy Utilities
release: "264"
---
# Upgrading the Attribute Schema

After reviewing the Attribute Schema Upgrade ConsiderationsJSONAttribute v2 Schema Upgrade Considerations, choose one of the two upgrade options. The first option is recommended for orgs with smaller data sets that are able to have downtime while performing the upgrade. The second option is recommended for orgs that cannot have downtime while performing the upgrade.

![Vlocity Communications, Media, and Energy logo](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cme_icon.png) This topic pertains to ​Salesforce Industries Communications, Media, and Energy Fall '18 and later.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_warning.png)

Warning

The migration is one-way only; the action is not reversible. Vlocity does not provide utilities to migrate back to the old schema model.

Custom Implementations using the JSONAttributeSupport class must use the new v2 methods outlined in JSONAttributeSupport. .

The Asset Attribute component on the Asset page is not supported by the v2 attribute model. If the use of this component is required, your org cannot be upgraded to the v2 attribute model. The Card Assets component will support the functionality for orgs using the v2 attribute model.

- **[Option One: Upgrading Schema with Downtime](https://help.salesforce.com/s/articleView?id=ind.v_admin_option_oneupgrading_schema_with_downtime_25937.htm&release=264.0.0&type=5)**  
    This procedure is recommended for orgs that can have downtime during the upgrade.
- **[Option Two: Upgrading Schema Without Downtime](https://help.salesforce.com/s/articleView?id=ind.v_admin_option_twoupgrading_schema_without_downtime_task.htm&release=264.0.0&type=5)**  
    This procedure is recommended for orgs that cannot allow downtime during the upgrade.