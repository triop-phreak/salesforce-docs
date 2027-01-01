---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6925a9f748729e49497f821809ee0d0adec8deccd8bcf30e5ebfd96ed5620ec2
title: Site Time Zone for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_site_time_zone.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_site_time_zone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aaee63e9cb49ceb67d07ef458058ecf6c0bf6b9246b4cdd75e719d83ac230815
description: Set the time zone for site-specific user interactions and tasks. Site-specific time zones affect any functionality defined with time periods, such as promotions.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Site Time Zone for B2C Commerce

Set the time zone for site-specific user interactions and tasks. Site-specific time zones affect any functionality defined with time periods, such as promotions.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

The default site time zone for sites created in Salesforce B2C Commerce is UTC. If you import a site without specifying a time zone, the time zone also defaults to UTC.

The site time zone governs functionality defined with time periods for that site. To set the time zone for scheduled and automated processes that aren't site-specific, see [Set Instance Time Zone in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_instance_time_zone.htm&release=264.0.0&type=5 "Set the time zone for tasks that aren't site-specific, such as scheduled and automated processes.").

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
2. Go to **Sites** | **Manage Sites** and select your site.
3. Select a site time zone.
4. Click **Apply**.

#### See Also

- [Set Instance Time Zone in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_instance_time_zone.htm&release=264.0.0&type=5 "Set the time zone for tasks that aren't site-specific, such as scheduled and automated processes.")