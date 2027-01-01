---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8410c8322cc7bfc103c5b34389813ba272018570a3c531917422aca9a3eabdc
title: Data Integrity Winter '23 Release Notes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/data_integrity_release_notes_240.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.data_integrity_release_notes_240.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1de170ae7ecad329a5d8fe9b3851a7f863142b0951f2607811ad0430de61407
description: Learn what's in Data Integrity (version 1.22) in Winter '23.
products:
  - Education
release: "264"
---
# Data Integrity Winter '23 Release Notes

Learn what's in Data Integrity (version 1.22) in Winter '23.

- **[Changes](https://help.salesforce.com/s/articleView?id=sfdo.data_integrity_release_notes_240.htm&release=264.0.0&type=5)**  
    Learn about the enhancements in Data Integrity (version 1.22) in Winter '23.
- **[Issues Closed](https://help.salesforce.com/s/articleView?id=sfdo.data_integrity_release_notes_240.htm&release=264.0.0&type=5)**  
    Learn about the issues that we fixed in Data Integrity (version 1.22) in Winter '23.
- **[New Metadata](https://help.salesforce.com/s/articleView?id=sfdo.data_integrity_release_notes_240.htm&release=264.0.0&type=5)**  
    Learn about the new metadata in Data Integrity (version 1.22) in Winter '23.

## Changes

Learn about the enhancements in Data Integrity (version 1.22) in Winter '23.

- We added a [Contact Standardization](https://help.salesforce.com/s/articleview?id=sfdo.ip_standardize_contacts.htm&type=5) job that checks if a person's deceased and verifies emails and phone numbers.
- We renamed the **Address Updates** tab to **Data Updates**.
- Insights Platform Data Integrity now supports Brazilian Portuguese.
- We made multiple updates to improve accessibility, including:
    
    - Fixed decorative icon images which don't contain any alternative text for assistive technology.
    - Fixed decorative icon images for Timeline and Skipped which don't contain any alternative text.
    - Nested the heading structure on the **Get Started** and **Address Updates** pages.
    - Fixed empty links before the title text on the **Scheduled Address Updates** screen.
    - Tool tip content is accessible via keyboard focus.
- We updated the upper limit for our Estimated Records query to 500,000 records and improved the query so that it doesn't time out. When more than 500,000 records are included in a job, we now display 500,000+ records.
- We fixed an issue related to Data8 credentials where we were sending a hardcoded workflow name to Data8 instead of user specified details.
- We added the ability for our UK users to see past updates in NCOA audit jobs n the **In Progress and Past Updates** section.

## Issues Closed

Learn about the issues that we fixed in Data Integrity (version 1.22) in Winter '23.

- [Known Issue](https://trailblazer.salesforce.com/issues_view?id=a1p4v000002klefqak&title=data-issues-on-ncoa-export-file): Fixed formatting of NCOA job CSV file
- [Known Issue](https://trailblazer.salesforce.com/issues_view?id=a1p4v000002kvdtqa4&title=national-change-of-address-ncoa-export-file-has-null-value-in-current-address-id-field): Fixed issue related to Salesforce ID values in NCOA job CSV file
- [Known Issue](https://trailblazer.salesforce.com/issues_view?id=a1p4v000002kvcgqao&title=national-change-of-address-ncoa-export-file-email-link-error): Fixed link to download NCOA job CSV file

## New Metadata

Learn about the new metadata in Data Integrity (version 1.22) in Winter '23.

### Fields

- insights\_\_Deceased\_Reviewed\_Date\_\_c
- insights\_\_Deceased\_Date\_\_c
- insights\_\_Email\_Verified\_\_c
- insights\_\_Email\_Reviewed\_Date\_\_c
- insights\_\_Email\_Status\_\_c
- insights\_\_Phone\_Verified\_\_c
- insights\_\_Phone\_Reviewed\_Date\_\_c
- insights\_\_Phone\_Status\_\_c