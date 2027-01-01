---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34f171e76fa1ab23484c8542999081427a813b2fb2439c69b6cb5ca1411e69c6
title: Resolve Archive Page Display Issues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/archive_o_resolve_archive_page_display_issues.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.archive_o_resolve_archive_page_display_issues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4ac2aad61787ac9c8c4f0ffa0da26f856829db8330eb1a134303180ee663724
description: A recent display issue in Salesforce Lightning causes the Activities List View and the Policies (Deprecated) pages in the Archive managed package to display as empty, preventing access to options such as View and New.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Resolve Archive Page Display Issues

A recent display issue in Salesforce Lightning causes the Activities List View and the Policies (Deprecated) pages in the Archive managed package to display as empty, preventing access to options such as View and New.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note This content relates to Archive. For Salesforce Archive, see [Store Data Externally with Salesforce Archive](https://help.salesforce.com/s/articleView?id=xcloud.archive_overview.htm&type=5&language=en_US).

To resolve the issue appearing in Activities tab, add the following to the URL: `/list?filterName=OB_Archiver__All_Logs`

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note `OB_Archiver__ArchiveLog__c` must come after the URL.

To resolve the issue appearing in the Policies (Deprecated) tab, add the following to the URL: `/list?filterName=OB_Archiver__All_Policies`

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note `OB_Archiver__ArchivingPolicy__c` must come after the URL

For more information, see [Error 'The Requested Resource Does Not Exist' on List Views from Managed Package](https://issues.salesforce.com/issue/a028c00000yyKJyAAM/maps-lite-error-the-requested-resource-does-not-exist-on-list-views-from-managed-package)