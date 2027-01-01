---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56e677480cc1ab5d7500f785021b68fece7181990da087c95da7994c9e152b59
title: Learn about CRM Analytics Platform Licenses and Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_help_setup_general.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_help_setup_general.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a64f022fe675c5459e70d9b3ec4bc2eb7a70b55ab3181dc10d5084d61fa5ee5e
description: Introduce yourself to CRM Analytics setup fundamentals, which apply to both basic and advanced setup procedures.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Learn about CRM Analytics Platform Licenses and Permission Sets

Introduce yourself to CRM Analytics setup fundamentals, which apply to both basic and advanced setup procedures.

Each CRM Analytics Growth and CRM Analytics Plus license is a single-user license that provides access to CRM Analytics. The license limits your instance of the CRM Analytics to 1 billion rows of data. If you require more data, you can purchase CRM Analytics - Additional Data Rows, which entitles you to 100 million more rows.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)

Important

- CRM Analytics license data storage limits are contractual, not technical. Licensee agrees to strictly monitor its total number of data rows.
- If you purchased a CRM Analytics Growth license before October 20, 2015 with Analytics Cloud Builder or Analytics Cloud Explorer permission set licenses: Read [Set up the CRM Analytics Platform With Licenses Purchased Before October 20, 2015](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_permission_set_licenses.htm&release=264.0.0&type=5 "If you purchased an Analytics Cloud Builder or Analytics Cloud Explorer license before October 20, 2015, you can continue to use your licenses to set up the Analytics platform for users in your organization or you can migrate to the new single-user Analytics Growth license."). If you’re migrating users from Builder or Explorer licenses to the new CRM Analytics Growth license: See [Migrating From CRM Analytics Licenses Purchased Before 10/20/2015 to New CRM Analytics Platform Licenses](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_migrate.htm&release=264.0.0&type=5 "To complete migration from previous Analytics Cloud Builder and Analytics Cloud Explorer licenses purchased before October 20, 2015, to the new CRM Analytics Growth license, you may need to set up CRM Analytics users in your organization with new permission sets.") before you start the setup process for those users.
- If you disable CRM Analytics, user permissions are removed from each defined permission set. If you re-enable CRM Analytics later, you must define the permission sets again.

## CRM Analytics License Permission Sets

The CRM Analytics Growth license includes two prebuilt permission sets:

- CRM Analytics Growth Admin enables all permissions required to administer the CRM Analytics platform, including permissions to create and manage CRM Analytics templated apps and Apps.
- CRM Analytics Growth User enables all permissions required to use the CRM Analytics platform and CRM Analytics templated apps and Apps.

The CRM Analytics Plus license includes two prebuilt permission sets:

- CRM Analytics Plus Admin enables all permissions required to administer the CRM Analytics platform and Einstein Discovery, including permissions to create and manage CRM Analytics templated apps and Apps, and Einstein Discovery for Reports.
- CRM Analytics Plus User enables all permissions required to use the CRM Analytics platform, Einstein Discovery, and CRM Analytics templated apps and Apps, and Einstein Discovery for Reports.

Basic setup involves choosing and assigning the prebuilt permission sets. To create your own custom CRM Analytics permission sets, use advanced setup.

When you assign any CRM Analytics permission set to users in your org, Salesforce _auto-assigns_ the CRM Analytics Growth permission set license to that user.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note

For efficiency, you can assign a permission set to groups of users. You can also assign multiple permission sets to a user.

You can assign a CRM Analytics permission set license along with any of the following Salesforce user licenses:

- Lightning Platform (app subscription)
- Lightning Platform (one app)
- Full CRM
- Salesforce Platform
- Salesforce Platform One

#### See Also

- [CRM Analytics Limitations](https://help.salesforce.com/s/articleView?id=analytics.bi_limitations.htm&release=264.0.0&type=5 "CRM Analytics differs from other Salesforce features in some ways.")