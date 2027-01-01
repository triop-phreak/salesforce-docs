---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4b7efbefbd221cccba292bd12a598b922e44e769bfd255229c13746c6da5de9
title: Streamline Data Migrations by Managing Gift Validations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_fundraising_streamline_data_migrations.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fundraising_streamline_data_migrations.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 705d160e19c8f884e045bdbba869ce11b534af5d1259fe9c7dfd137280450812
description: Gain more control over your fundraising data by pausing gift validations during initial imports and delta loads. To prevent migration errors and reduce manual rework, turn off some validations for gift transactions, commitment, and schedules. Pause gift validations in Fundraising Settings, or with the Business Process API. After completing your migration, easily re-enable these rules to preserve ongoing data integrity while referencing a new, comprehensive list of all gift validation requirements.
products:
  - Cross Cloud
release: "262"
---
# Streamline Data Migrations by Managing Gift Validations

Gain more control over your fundraising data by pausing gift validations during initial imports and delta loads. To prevent migration errors and reduce manual rework, turn off some validations for gift transactions, commitment, and schedules. Pause gift validations in Fundraising Settings, or with the Business Process API. After completing your migration, easily re-enable these rules to preserve ongoing data integrity while referencing a new, comprehensive list of all gift validation requirements.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions where Fundraising is enabled.

**Who:** Users with the FundraisingAccess permission set can use Agentforce Nonprofit. To use Fundraising with Agentforce Education, turn on Fundraising in Agentforce Education, and then create and assign a permission set to your users.

**How:** From Setup, in the Quick Find box, enter Fundraising, and select **Fundraising Settings**. Scroll down the page to Pause Gift Validations and pause the gift validations to ease your data migration.

#### See Also

- [_Salesforce Help_: Configure Fundraising Settings (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_configure_fundraising_settings.htm&language=en_US)
- [_Salesforce Nonprofit Cloud Developer Guide_: Fundraising Business APIs (can be outdated or unavailable during release preview)](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_fundraising_business_api_rest_reference.htm)