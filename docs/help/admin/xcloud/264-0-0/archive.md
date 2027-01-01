---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df608a23a8dbb491fe64292330ef569b685506e6928dc54b0adbdb73c6a11872
title: Archive App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/archive.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.archive.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bf2983f92c23b13edd6b3f7a2c63da3b1d50cedc48f18e21d8d093404e8f549
description: Manage growing data volumes and improve system performance by archiving old or inactive data. The Archive app not only enhances system performance by reducing data volume but also helps you maintain accurate and consistent data. You keep only important and reliable information in production.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Archive App

Manage growing data volumes and improve system performance by archiving old or inactive data. The Archive app not only enhances system performance by reducing data volume but also helps you maintain accurate and consistent data. You keep only important and reliable information in production.

- **[Get Started with the Archive App](https://help.salesforce.com/s/articleView?id=xcloud.archive_get_started_with_archive.htm&release=264.0.0&type=5)**  
    The Archive app helps you manage storage costs and improve performance. Archive moves historical data out of your org.
- **[Archive Admin Permissions](https://help.salesforce.com/s/articleView?id=xcloud.archive_admin_permissions.htm&release=264.0.0&type=5)**  
    To secure sensitive archived data and manage storage efficiently, configure granular access levels for admins and end users. A role-based approach restricts unarchive or purge capabilities to authorized users or teams based on their specific operational requirements.
- **[Authenticated User Permission Requirements for Archive](https://help.salesforce.com/s/articleView?id=xcloud.archive_authenticated_user_permission_requirements.htm&release=264.0.0&type=5)**  
    Archive connects to your Salesforce org through the API via an Authenticated User. This user account serves as the integration point for all Archive operations.
- **[Troubleshoot OAuth and Connected Apps Access Blockages](https://help.salesforce.com/s/articleView?id=xcloud.archive_troubleshoot_oauth_connected_apps_access.htm&release=264.0.0&type=5)**  
    Resolve OAuth and Connected Apps issues that block access when you authenticate the Archive app.
- **[Hyperforce Infrastructure in the Archive App](https://help.salesforce.com/s/articleView?id=xcloud.archive_hyperforce_infrastructure.htm&release=264.0.0&type=5)**  
    Your Archive region—not your Salesforce org's Hyperforce status—determines whether Archive uses an authenticated user or the Platform Integration User (PIU), and which setup, security, and import and export options you see.
- **[Archive Regions and IP Addresses for Allowlisting](https://help.salesforce.com/s/articleView?id=xcloud.archive_regions_and_ip_addresses_for_allowlisting.htm&release=264.0.0&type=5)**  
    Find the AWS data center locations where Archive stores data. To ensure successful connection requests, add the IP addresses for your specific region to your organization's allowlist.
- **[Archive Dashboard (Home Tab)](https://help.salesforce.com/s/articleView?id=xcloud.archive_dashboard_home_tab.htm&release=264.0.0&type=5)**  
    The Archive app dashboard under Home provides a comprehensive overview of your data, file storage, and other essential metrics.
- **[Run an Archive Field-Level Security (FLS) Report](https://help.salesforce.com/s/articleView?id=xcloud.archive_run_an_archive_fls_report.htm&release=264.0.0&type=5)**  
    To identify which fields to include or exclude during the archive process, run a Field-Level Security (FLS) Report in the Archive app.
- **[Archive Storage Analyzer](https://help.salesforce.com/s/articleView?id=xcloud.archive_storage_analyzer.htm&release=264.0.0&type=5)**  
    Analyze data and file storage consumption in your org to identify archiving opportunities and create policies directly from the analysis workflow.
- **[Configure Archive Settings](https://help.salesforce.com/s/articleView?id=xcloud.archive_configure_archive_settings.htm&release=264.0.0&type=5)**  
    Configure settings to archive, unarchive, purge, search, display, and export records in the Archive app.
- **[Get Started with Archive Policies](https://help.salesforce.com/s/articleView?id=xcloud.archive_get_started_with_archive_policies.htm&release=264.0.0&type=5)**  
    Use the Archive app to create automated, scheduled policies that manage your data's lifecycle.
- **[Create Archive Policies](https://help.salesforce.com/s/articleView?id=xcloud.archive_create_policies.htm&release=264.0.0&type=5)**  
    To select specific records for archiving, define filters, schedule a process, and set data retention periods, create a policy in the Archive app.
- **[Manage Archive Policies](https://help.salesforce.com/s/articleView?id=xcloud.archive_manage_policies.htm&release=264.0.0&type=5)**  
    To streamline your data archiving process in the Archive app, run, edit, clone, estimate, and preview archive policies.
- **[Archive Activities Tab](https://help.salesforce.com/s/articleView?id=xcloud.archive_activities_tab.htm&release=264.0.0&type=5)**  
    The Activities tab opens the Activities Table in the default list view of logs in the Archive app. You can create your own custom list views to filter and sort this information.
- **[Set Up the Archive Component in the Archive App](https://help.salesforce.com/s/articleView?id=xcloud.archive_set_up_archive_widget.htm&release=264.0.0&type=5)**  
    Show archived data as related lists within Salesforce. Even though the data has been archived and is no longer stored directly in Salesforce, end users can still access and view the data in the familiar Salesforce interface.
- **[Manage Archive Component Controls and Layout](https://help.salesforce.com/s/articleView?id=xcloud.archive_manage_widget_controls_and_layout.htm&release=264.0.0&type=5)**  
    Manage the display and configuration of objects within the Archive component, defining both root and child objects that end users can query. Also, the layout provides insights into root-child object relationships via the Is Root identifier.
- **[Grant Access to the Archive Component in Experience Cloud](https://help.salesforce.com/s/articleView?id=xcloud.archive_grant_widget_access_in_experience_cloud.htm&release=264.0.0&type=5)**  
    To access the Archive component in Experience Cloud, assign users the appropriate permission set.
- **[Add the Archive Component to Lightning Pages](https://help.salesforce.com/s/articleView?id=xcloud.archive_add_archive_widget_to_lightning_pages.htm&release=264.0.0&type=5)**  
    Add an Archive component to Lightning Experience record pages by using one of these procedures.
- **[Archived Related Records on Lightning Record Pages](https://help.salesforce.com/s/articleView?id=xcloud.archive_show_related_records_for_custom_component.htm&release=264.0.0&type=5)**  
    The Archive component shows archived child records, such as Cases, on a parent record, such as an Asset, by using the context of the Lightning record page where you place it.
- **[Create a Lightning Record Page for Archived Child Records](https://help.salesforce.com/s/articleView?id=xcloud.archive_create_record_page_for_archived_records.htm&release=264.0.0&type=5)**  
    Place the Archive component on a custom Lightning record page so users see archived child records, such as Cases, on a parent record, such as an Asset.
- **[Add the Archive Component to Page Layouts in Salesforce Classic](https://help.salesforce.com/s/articleView?id=xcloud.archive_add_the_archive_component_to_page_layouts_in_salesforce_classic.htm&release=264.0.0&type=5)**  
    Add Archive components to Salesforce Classic page layouts so users can view archived related records directly from primary records.
- **[Show Archived Files on Email Messages in Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.archive_view_archived_emailmessage_attachments.htm&release=264.0.0&type=5)**  
    To show archived files, such as attachments, on email message records, embed the Archive component in a Visualforce page. Then add the page to the email message page layout.
- **[Archive Component Restriction Rules](https://help.salesforce.com/s/articleView?id=xcloud.archive_widget_restriction_rules.htm&release=264.0.0&type=5)**  
    Control end-user visibility in Salesforce of specific archived records according to object sharing tables in the Archive app. Applicable to Archive Single Objects and Archive Multiple Objects components.
- **[View Archived Records in the Archive App](https://help.salesforce.com/s/articleView?id=xcloud.archive_view_archived_records.htm&release=264.0.0&type=5)**  
    When a record is archived, the Archive app preserves the record's metadata at the time of archiving, including its assigned Record Type and the data available on the layout. Page Layouts are based on the viewing user's profile, while Dynamic Forms aren't supported for archived records.
- **[Archive Search](https://help.salesforce.com/s/articleView?id=xcloud.archive_search.htm&release=264.0.0&type=5)**  
    Search for and view the records you've archived. Archive Search respects only object-level permissions, not sharing rules or role hierarchy, so users with access can view all records for accessible objects. Limit access to admins.
- **[Manage Index Fields in the Archive App](https://help.salesforce.com/s/articleView?id=xcloud.archive_manage_index_fields.htm&release=264.0.0&type=5)**  
    Efficient management of index fields in the Archive app is essential for optimizing search and query performance. Archive automatically indexes certain fields based on internal algorithms. However, some fields can't be indexed at all, and you configure others manually. The Index Fields Setup feature shows admins which fields are indexable so that they can manually select fields to improve search performance.
- **[Retention Vs Purge Policies in the Archive App](https://help.salesforce.com/s/articleView?id=xcloud.archive_retention_vs_purge_policies_in_archive.htm&release=264.0.0&type=5)**  
    Retention sets how long Archive keeps records, and each archive policy has one retention period and one **Source**. A purge policy deletes records before that period ends, such as for Right to Be Forgotten requests.
- **[How Purge Policies Work](https://help.salesforce.com/s/articleView?id=xcloud.archive_how_purge_policies_work.htm&release=264.0.0&type=5)**  
    A purge policy permanently deletes archived records that match your query conditions, up to 1,000,000 records in each run. It doesn't delete records under legal hold or records protected by Archived Data Protected from Purge.
- **[Purge Policies](https://help.salesforce.com/s/articleView?id=xcloud.archive_purge_policies.htm&release=264.0.0&type=5)**  
    Define data removal policies for archived records in the Archive app. Purge policies override the original data retention expiration set at the time of archiving. When designated to do so, purge policies permanently delete data.
- **[Unarchive from Archive Search or the Archive Component](https://help.salesforce.com/s/articleView?id=xcloud.archive_unarchive_from_archive_search_or_widget.htm&release=264.0.0&type=5)**  
    Restore archived records to your Salesforce org from Archive Search or the Archive component in the Archive app. Unarchive a root record with its related child records, or unarchive up to 1,000 records of one object type at once from Archive Search.
- **[Archive Apex—Right to Be Forgotten (RTBF)](https://help.salesforce.com/s/articleView?id=xcloud.archive_apex_rtbf.htm&release=264.0.0&type=5)**  
    Data privacy regulations grant individuals the Right to Be Forgotten (RTBF), requiring organizations to securely erase personal data upon request. Archive Apex enables compliance by identifying and deleting specific data from the Archive app, ensuring thorough removal while preserving the integrity of other archived data.
- **[Archive Apex Data Queries](https://help.salesforce.com/s/articleView?id=xcloud.archive_apex_data_queries.htm&release=264.0.0&type=5)**  
    Archive Apex Data Queries enable programmatic access to archived data in the Archive app. These data queries automate business processes, support third-party system integrations, create custom views and reports, and cross-reference archived data with active records.
- **[Archive Apex Testing](https://help.salesforce.com/s/articleView?id=xcloud.archive_apex_testing.htm&release=264.0.0&type=5)**  
    Before working in your production environment, test your Apex Class Wrapper in Archive Apex in the Archive app.
- **[Unarchive Apex](https://help.salesforce.com/s/articleView?id=xcloud.archive_apex_unarchive_records.htm&release=264.0.0&type=5)**  
    Programmatically unarchive records in the Archive app based on specific filters and retrieve search results that match your request.
- **[Manage Legal Hold Requests in the Archive App](https://help.salesforce.com/s/articleView?id=xcloud.archive_manage_legal_hold_requests_in_archive.htm&release=264.0.0&type=5)**  
    Place archived records on legal hold by creating a legal hold request in the Archive app. When records are under legal hold, they can't be unarchived, deleted, or removed—whether accessed through the SDK RTBF or the user interface.
- **[Restrict Visibility for Imported Data in the Archive App](https://help.salesforce.com/s/articleView?id=xcloud.archive_import_restrict_data_visibility.htm&release=264.0.0&type=5)**  
    Secure sensitive archived records by manually enabling Archive Component Restriction Rules and uploading custom sharing entries for specific objects. This configuration prevents unauthorized users from accessing imported data in the Archive component while maintaining visibility for record owners.
- **[Import Data from a Local Drive in the Archive App](https://help.salesforce.com/s/articleView?id=xcloud.archive_import_data_from_local_drive.htm&release=264.0.0&type=5)**  
    Import offloaded Salesforce data stored in local CSV files to the Archive app staging area. Then manage the final data migration and set specific retention periods for your records by configuring an Archive import policy.
- **[Prepare Your Data and AWS S3 Environment for Archive Import](https://help.salesforce.com/s/articleView?id=xcloud.archive_import_prepare_data_aws_s3_environment.htm&release=264.0.0&type=5)**  
    Successfully import offloaded Salesforce data into the Archive app.
- **[Manage Staged Data](https://help.salesforce.com/s/articleView?id=xcloud.archive_import_manage_staged_data.htm&release=264.0.0&type=5)**  
    View or clear records in the staging area before archiving them.
- **[Export Archive Search Results](https://help.salesforce.com/s/articleView?id=xcloud.archive_export_search_results.htm&release=264.0.0&type=5)**  
    Set criteria to find target archived records in the Archive app and export the search results. You can download these search results as a CSV file.
- **[Export Archive Data to a CSV File](https://help.salesforce.com/s/articleView?id=xcloud.archive_export_from_archive_csv_to_download.htm&release=264.0.0&type=5)**  
    Export archived records from the Archive app to a CSV file that you download. Export all objects or only the objects that you select.
- **[Export to AWS S3 Bucket](https://help.salesforce.com/s/articleView?id=xcloud.archive_export_to_aws_s3_bucket.htm&release=264.0.0&type=5)**  
    Export data from the Archive app to an AWS S3 bucket as CSV files, including attachments. Run a one-time export, or turn on daily incremental exports to send only newly archived data.
- **[Export Archive Data to Your Amazon S3 Bucket on Hyperforce](https://help.salesforce.com/s/articleView?id=xcloud.archive_export_to_s3_hyperforce.htm&release=264.0.0&type=5)**  
    Send data from the Archive app on Hyperforce to an Amazon S3 bucket that you control. Archive generates the bucket policy, so you grant access in AWS without sharing access keys. Archive exports all objects in your staging area and groups them by object type.
- **[Archive Incremental Export](https://help.salesforce.com/s/articleView?id=xcloud.archive_incremental_export.htm&release=264.0.0&type=5)**  
    Incremental exports to an Amazon S3 bucket send only data archived since your last export, instead of the entire dataset from the Archive app every time. They run daily and send CSV files that include attachments.
- **[Archive Limitations](https://help.salesforce.com/s/articleView?id=xcloud.archive_limitations.htm&release=264.0.0&type=5)**  
    Various limitations and unsupported features for archiving, unarchiving, and other functionalities within the Archive app, including policy record limits, object exclusions, and operational constraints.
- **[Image Limitation for Archive Content Notes](https://help.salesforce.com/s/articleView?id=xcloud.archive_content_note_image_limitation.htm&release=264.0.0&type=5)**  
    Content Notes that contain embedded images can't be archived in the Archive app.
- **[Common Errors and Warnings in the Archive App](https://help.salesforce.com/s/articleView?id=xcloud.archive_common_errors_and_warnings.htm&release=264.0.0&type=5)**  
    Errors and warnings that occur when using the Archive app, and how to solve them.
- **[Salesforce Objects Excluded from the Archive App](https://help.salesforce.com/s/articleView?id=xcloud.archive_objects_excluded_from_archive.htm&release=264.0.0&type=5)**  
    Objects excluded from the Archive app fall into one of these categories: non-deletable and non-queryable objects, or objects without relationship names.
- **[Create a Custom Agent Action](https://help.salesforce.com/s/articleView?id=xcloud.archive_create_a_custom_agent_action.htm&release=264.0.0&type=5)**  
    Create a reusable action, and then assign that action to the agent in the Archive app.
- **[Search with the Archive Agent](https://help.salesforce.com/s/articleView?id=xcloud.archive_search_with_archive_agent.htm&release=264.0.0&type=5)**  
    Search for archived records in the Archive app by using the Archive Agent. Specify an object directly in your search phrase, add criteria for accuracy, and work within system limitations to find the records you need.