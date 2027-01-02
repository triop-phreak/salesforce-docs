---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51389ef34c1fc7562b750616e362dfe8a2d9c3af27c036d137a5f30f2450736a
title: Configure State and Country/Territory Picklists
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/caf-dev/guides/caf/caf-dev-configure-picklists.md
canonical_url: https://developer.salesforce.com/docs/platform/caf-dev/guide/caf-dev-configure-picklists.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f10e266c1cc43e32148eec82448be797653d6ae1b4d7bab93cdd8338e282b41c
products:
  - Salesforce Platform
---

# Configure State and Country/Territory Picklists

Custom Address Fields uses picklists for the State and Country address fields. Before you enable custom address fields, configure State and Country/Territory picklists.

|Required Editions|
|-----------------|
|Available in: all editions except Database.com.|

**note:** Before you enable custom address fields, review the [Custom Address Fields Requirements and Limitations](https://developer.salesforce.com/docs/platform/caf-dev/guide/caf-dev-limitations.md). To discuss the feature and ask questions, join the [Custom Address Fields Discussion](https://trailhead.salesforce.com/trailblazer-community/groups/0F94S000000H3KISA0) group on the Trailblazer Community.

If State and Country/Territory picklists are enabled, those picklist values are used in standard address fields. With Custom Address Fields, the same picklist values are automatically available in custom address fields. You can’t specify separate picklist values for standard and custom address fields.

If State and Country/Territory Picklists aren’t enabled, those picklists are enabled for custom address fields with Custom Address Fields. By default, all countries, territories, and their states and provinces are visible to users. To specify the available picklist values in Salesforce, configure State and Country/Territory Picklists.

When you configure these picklist values, the behavior of standard address fields is unaffected unless you enable State and Country/Territory Picklists for standard fields through Setup. Enabling the picklists for standard fields isn’t required to use Custom Address Fields.

To configure the picklists, use the [AddressSettings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_addresssettings.htm) Metadata API or see [Configure State and Country/Territory Picklists](https://help.salesforce.com/s/articleView?id=admin_state_country_picklists_configure.htm) in Salesforce Help.

For details on enabling the picklists for standard address fields, see [Let Users Select States, Countries, and Territories from Picklists](https://help.salesforce.com/s/articleView?id=xcloud.admin_state_country_picklists_overview.htm&type=5) in Salesforce Help.

