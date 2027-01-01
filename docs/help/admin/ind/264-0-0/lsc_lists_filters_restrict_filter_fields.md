---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88050ccbae204fe23b24edb02153a594dadeb2183b38690904a164531bab5f89
title: Specify Which Fields Are Available to Filter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_lists_filters_restrict_filter_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_lists_filters_restrict_filter_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e76243e5eaf94a9bc311ec32f3c7d6329b6ab7999aeb2aede84ff4fde80dbf0b
description: Keep account filter criteria relevant by controlling which fields users can use when creating account filters. Create a field set for each supported object to restrict the available filter fields.
products:
  - Life Sciences
release: "264"
---
# Specify Which Fields Are Available to Filter

Keep account filter criteria relevant by controlling which fields users can use when creating account filters. Create a field set for each supported object to restrict the available filter fields.

To show accounts in a filter defined by a user, default Provider Account Territory Information (PATI) records require these criteria in addition to customer criteria:

- Set `IsAvailableOffline` to `true`.
- The Preferred Address has a value.
- The territory aligns with the current active territory.
- A matching ObjectTerritory2Association record exists where ObjectId is the accountId and Territory2Id is the current active territory.

Restricting fields keeps filter criteria relevant and supported.

To restrict filter fields, create a field set for each supported object that contains only the fields that users can filter by. See [Create and Edit Field Sets](https://help.salesforce.com/s/articleView?id=platform.fields_editing_field_sets.htm&language=en_US&type=5).

1. From the App Launcher, select **Admin Console**.
2. Select **Lists and Filters**, and then select **Filters**.
3. Select whether to apply the settings to all the profiles in your org or to a specific profile.
4. In the Available Fields section, select a field set for each object to specify which fields users can use when creating account filters.
5. Save your changes.