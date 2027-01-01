---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28964907b5751736c082b78f623db41496a6b6fa2eea4f5aacbbb16803ef0404
title: Use API to Manage Data Detect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 574704c4638aca71d698927b49a54b57bf832ec675d9ac10820ef791bbec2d05
description: Use the Data Detect API to create and manage scan policies, run scans for sensitive data in your org, and retrieve the results.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Use API to Manage Data Detect

Use the Data Detect API to create and manage scan policies, run scans for sensitive data in your org, and retrieve the results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with the Salesforce Shield or Data Detect Licenses.</td></tr></tbody></table>

- **[Retrieve Data Detect Policies](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_get_policy_api.htm&release=264.0.0&type=5)**  
    Returns the list of existing policies with their details.
- **[Scan a Data Detect Policy](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_post_scan_api.htm&release=264.0.0&type=5)**  
    Starts a Data Detect scan for the specified policy.
- **[Get a List of Job Sessions](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_get_sessions_api.htm&release=264.0.0&type=5)**  
    Returns the list of all job sessions.
- **[Stop a Running Scan](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_stop_scan_api.htm&release=264.0.0&type=5)**  
    Stops the specified scan.
- **[Resume a Scan](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_resume_scan_api.htm&release=264.0.0&type=5)**  
    Resumes the specified scan.
- **[Get the Policy Snapshot of a Job Session](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_get_session_policy.htm&release=264.0.0&type=5)**  
    Returns the scan policy settings applied to a specific scan job session.
- **[Create a One-Time Data Detect Scan Policy](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_one_time_policy_api.htm&release=264.0.0&type=5)**  
    Creates a one-time Data Detect scan policy.
- **[Create a Recurring Data Detect Scan Policy](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_recurring_policy_api.htm&release=264.0.0&type=5)**  
    Creates a recurring Data Detect scan policy that runs automatically on a defined schedule.
- **[Get a List of Scannable Objects in a Scan Policy](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_get_scannable_objects_api.htm&release=264.0.0&type=5)**  
    Returns a list of all scannable objects that can be added to a scan policy.
- **[Add Objects to a Scan Policy](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_add_objects_to_policy_api.htm&release=264.0.0&type=5)**  
    Adds objects to an existing scan policy. Returns 400 if a scan is scheduled or running, if no object could be added, or if the policy’s object limit is reached.
- **[Get Available Sensitive Data Categories](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_get_categories_api.htm&release=264.0.0&type=5)**  
    Returns a list of sensitive data categories that can be scanned for by Data Detect.
- **[Add Sensitive Data Categories to a Scan Policy](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_add_categories_api.htm&release=264.0.0&type=5)**  
    Adds sensitive data categories to a scan policy.
- **[Update Sensitive Data Categories in a Scan Policy](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_update_categories_api.htm&release=264.0.0&type=5)**  
    Replaces a scan policy’s sensitive data categories with the specified list.
- **[Remove Sensitive Data Categories from a Scan Policy](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_remove_categories_api.htm&release=264.0.0&type=5)**  
    Removes the specified sensitive data categories from a scan policy.
- **[Add a Custom Pattern to a Scan Policy](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_add_pattern_api.htm&release=264.0.0&type=5)**  
    Adds a custom regular expression (regex) pattern to a scan policy. Policies are limited to 10 patterns.
- **[Update a Custom Pattern in a Scan Policy](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_update_pattern_api.htm&release=264.0.0&type=5)**  
    Replaces a custom pattern in a scan policy.
- **[Get Scan Policy Configuration Metadata](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_get_policy_configuration.htm&release=264.0.0&type=5)**  
    Returns the metadata that defines a scan policy’s configuration.
- **[Get Job Session Metadata](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_get_session_metadata_api.htm&release=264.0.0&type=5)**  
    Returns the metadata that defines a job session.
- **[Get Job Session Results](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_get_session_results_api.htm&release=264.0.0&type=5)**  
    Returns the aggregated results of a job session.
- **[Get Objects and Fields of a Job Session](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_get_session_objects_api.htm&release=264.0.0&type=5)**  
    Returns the scanned objects and fields of a job session.
- **[Get Findings of an Object](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_get_object_findings_api.htm&release=264.0.0&type=5)**  
    Returns the sensitive data findings of a specified object scanned in a job session.
- **[Get Findings of a Field](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_get_field_findings_api.htm&release=264.0.0&type=5)**  
    Returns the sensitive data findings of a specified field scanned in a job session.
- **[Generate Results CSV](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_generate_results_api.htm&release=264.0.0&type=5)**  
    Starts generating the downloadable results .csv file for a completed scan job session. The file doesn't include sensitive values. Generation is asynchronous and only started if no CSV has been requested for the session.
- **[Get Results CSV Download URL](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_get_results_csv_api.htm&release=264.0.0&type=5)**  
    Returns the URL of the downloadable results .csv file. Returns 200 if the file is ready to download, or 503 while it’s still generating.