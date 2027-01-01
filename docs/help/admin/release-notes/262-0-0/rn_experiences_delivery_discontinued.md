---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fefea1ac26112ca452512ed3bb325ac065fc50eab357ee828afc2e5b71e7a612
title: Experience Delivery (Beta) Is Being Discontinued
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_experiences_delivery_discontinued.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_experiences_delivery_discontinued.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0109993aa17da6a815c842c5e3c5ace535b00f0e5753e124925e277683f12684
description: The Experience Delivery infrastructure for LWR sites, previously announced as a beta feature, is being discontinued in Winter ’27. You can continue to use Experience Delivery until then. However, we recommend that you turn off this feature ahead of time.
products:
  - Cross Cloud
release: "262"
---
# Experience Delivery (Beta) Is Being Discontinued

The Experience Delivery infrastructure for LWR sites, previously announced as a beta feature, is being discontinued in Winter ’27. You can continue to use Experience Delivery until then. However, we recommend that you turn off this feature ahead of time.

**Where:** This change applies to [LWR sites](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&type=5&language=en_US) accessed through Lightning Experience and Salesforce Classic in Enterprise, Performance, and Unlimited editions. Developer Edition isn’t supported.

**When:** This change is available as of June 2026. The change is enforced as of October 2026.

**How:** Turning off Experience Delivery automatically publishes the site. Before you turn off the feature, make sure that all changes to the site are ready for publication. Then go to the site’s Workspaces | Administration | Settings page and select **Disable**. The site is published and migrated to the standard Lightning Web Runtime infrastructure.

Beginning in Winter ’27, when you publish a site that’s still hosted on Experience Delivery, the site is migrated automatically to the standard LWR infrastructure.

#### See Also

- [_LWR Sites for Experience Cloud_: Experience Delivery (Beta)](https://developer.salesforce.com/docs/atlas.en-us.exp_cloud_lwr.meta/exp_cloud_lwr/experience_delivery.htm)