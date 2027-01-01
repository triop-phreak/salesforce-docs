---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e31d1692106860c13f8286580fe07f6571e811c3d7306519d784afb7d3945dd
title: Archiving in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_archiving.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_archiving.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64be70b7acfff8c0abbd1638e445ad6fec166b9765398902e586a84358401fc0
description: You can't automatically roll back instances impacted by data import. Therefore, it’s a good practice to create an archive of your existing site that you can roll back to if the import fails.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Archiving in B2C Commerce

You can't automatically roll back instances impacted by data import. Therefore, it’s a good practice to create an archive of your existing site that you can roll back to if the import fails.

Salesforce recommends that you keep import feeds for a specified period and regularly export and archive data that only exists in the Business Manager. Exported data is also useful if users make a mistake in Business Manager and change or eliminate data inappropriately.

You can't roll back a feed, so archive at least the last feed. Then you can reimport an older version if the new feed doesn't pass validation. You can also archive feeds on your backend system.

B2C Commerce doesn't clean out archives automatically. To remove old archived files, create a custom job step and run it in a scheduled job. See [Create Custom Job Steps](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-custom-job-steps.html).