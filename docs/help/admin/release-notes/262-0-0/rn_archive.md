---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e917c93836c81393beaa2b6e710576954c6f168d80e6335b6e29c5e7da557cc1
title: Archive App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_archive.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_archive.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fba6aa43452b33360b142eb69a7d0ae654b8eb34913f60500e7db8c279de9b3a
description: Manage growing data volumes and improve system performance by autoarchiving old or inactive data. Keep only important and reliable information in production.
products:
  - Cross Cloud
release: "262"
---
# Archive App

Manage growing data volumes and improve system performance by autoarchiving old or inactive data. Keep only important and reliable information in production.

- **[Manage Staged Data Before Archiving](https://help.salesforce.com/s/articleView?id=release-notes.rn_262_archive_import_staging_management.htm&release=262.0.0&type=5)**  
    View or clear records in the staging area before you create an archive policy. Generate a summary report to see what records you imported, grouped by object type. Clear the staging area to delete unarchived records and start over.
- **[Test Archive Callouts in Apex with Mock HTTP Responses](https://help.salesforce.com/s/articleView?id=release-notes.rn_262_archive_apex_testing.htm&release=262.0.0&type=5)**  
    Mock archive callouts in your Apex test classes to test Archive Apex functionality without making actual HTTP requests to the archive service. Previously, customers couldn't mock archive callouts, which prevented complete unit testing of Apex code that uses Archive Apex.
- **[Integrate AI Agents with Archive Data Through the Archive Connect API](https://help.salesforce.com/s/articleView?id=release-notes.rn_archive_connect_api.htm&release=262.0.0&type=5)**  
    The Archive Connect API connects AI agents to archived data for search, unarchive, analysis, and management operations. AI agents handle compliance tasks such as Right To Be Forgotten (RTBF) erasure requests and Personally Identifiable Information (PII) anonymization, storage analysis, and job log retrieval—all without manual intervention. The API provides 13 tools accessed through the Headless 360 Model Context Protocol (MCP) server.
- **[Complete Unarchive Operations When Owners Are Inactive](https://help.salesforce.com/s/articleView?id=release-notes.rn_262_archive_integration_user_inactive_owners.htm&release=262.0.0&type=5)**  
    Complete unarchive operations even when the original record owner is inactive. Archive automatically assigns the record to the Integration User and retries the operation, eliminating manual reassignment steps.
- **[Choose How Archive Policies Handle Unsupported Objects](https://help.salesforce.com/s/articleView?id=release-notes.rn_archive_skip_unsupported_objects.htm&release=262.0.0&type=5)**  
    Control whether archive policies fail or continue when they encounter unsupported child objects. An Archive Settings toggle gives you the choice between policy failures that protect data integrity (default) or automatic skipping that prevents failures but can cause data loss. Archive excludes non-creatable objects from policies because archived data can't be unarchived if the object doesn't support record creation.
- **[Unarchive Up to 1,000 Records at Once from Archive Search](https://help.salesforce.com/s/articleView?id=release-notes.rn_archive_bulk_unarchive.htm&release=262.0.0&type=5)**  
    Unarchive up to 1,000 records at once directly from Archive Search results instead of unarchiving records one at a time.
- **[Query Archived Data from Deleted Objects in Archive Apex](https://help.salesforce.com/s/articleView?id=release-notes.rn_archive_query_deleted_objects.htm&release=262.0.0&type=5)**  
    Archive Apex Data Query now supports querying archived data from objects deleted from your production schema. Previously, deleting an object from production made its archived data inaccessible.
- **[Find Archived Records Faster with a Search Icon and Expanded Date Range](https://help.salesforce.com/s/articleView?id=release-notes.rn_archive_search.htm&release=262.0.0&type=5)**  
    Archive Search has a Search icon to initiate searches, and the default date range is one year. Date Archived is the default date field for all indexed objects. For objects without Date Archived indexing, Archive Search falls back to Last Modified Date automatically. These updates reduce the steps your users take to find archived records.
- **[Maintain Reliable Archive Performance with Request Rate Limits](https://help.salesforce.com/s/articleView?id=release-notes.rn_archive_rate_limits.htm&release=262.0.0&type=5)**  
    Archive enforces request rate limits for Data Query and Unarchive operations to maintain system stability and performance. If you exceed a limit, the system returns status code 429 and requires you to wait before retrying.
- **[Monitor Archive Progress with New Activity Statuses](https://help.salesforce.com/s/articleView?id=release-notes.rn_archive_activity_statuses_xml.htm&release=262.0.0&type=5)**  
    Manage archive jobs more precisely with three new activity statuses. The Discarded status indicates an abandoned import and that records moved to the Recycle Bin. The Interrupted and Max Interruptions statuses track recovery when the system automatically resumes jobs from saved checkpoints. .
- **[Manage Data More Efficiently with New Archive App Settings](https://help.salesforce.com/s/articleView?id=release-notes.rn_archive_settings.htm&release=262.0.0&type=5)**  
    Manage your data lifecycle with more control using new configuration options in the Archive app. You can now import Heroku data directly, unarchive content in private libraries, and enable automatic retries for email address validation errors.
- **[Access Archive 2.0 Data in Salesforce Classic](https://help.salesforce.com/s/articleView?id=release-notes.rn_archive_classic_related_lists.htm&release=262.0.0&type=5)**  
    View archived records in related lists directly from Salesforce Classic page layouts.
- **[Rename Archive App Features to Align with Salesforce Standards](https://help.salesforce.com/s/articleView?id=release-notes.rn_archive_rename.htm&release=262.0.0&type=5)**  
    Archive app features have new names to align with Salesforce core products. The widget is now the Archive component, and the Archive SDK is now Archive Apex. These updates create a consistent experience for admins and developers working across the platform.
- **[Prepare for Retirement of Own Archive Managed Package and Legacy Archive](https://help.salesforce.com/s/articleView?id=release-notes.rn_archive_end_of_llife.htm&release=262.0.0&type=5)**  
    Salesforce retires the Own Archive managed package and Legacy Archive products to prioritize a native archiving solution. The transition addresses scalability and error visibility limitations and improves performance. To maintain archiving capabilities, migrate to Archive 2.0 before the current subscription ends.