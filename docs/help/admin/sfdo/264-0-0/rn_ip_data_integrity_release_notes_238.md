---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3f84d1f5b973173890a43b0216366d97206b9c91714bc031920d0b49ba89eac
title: Data Integrity Summer '22 Release Notes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/rn_ip_data_integrity_release_notes_238.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.rn_ip_data_integrity_release_notes_238.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7eaaed7a4ab1ff58235c2f71ae298d85604efcb7eef4e509132e2a6db41c9325
description: Learn what's in Data Integrity (version 1.22) in Summer '22.
products:
  - Education
release: "264"
---
# Data Integrity Summer '22 Release Notes

Learn what's in Data Integrity (version 1.22) in Summer '22.

- **[Changes](https://help.salesforce.com/s/articleView?id=sfdo.rn_ip_data_integrity_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the enhancements in Data Integrity (version 1.22) in Summer '22.
- **[Fixes and Minor Enhancements](https://help.salesforce.com/s/articleView?id=sfdo.rn_ip_data_integrity_release_notes_238.htm&release=264.0.0&type=5)**  
    Review the fixes and minor enhancements in Data Integrity (version 1.22) in Summer '22.

## Changes

Learn about the enhancements in Data Integrity (version 1.22) in Summer '22.

- We now display the full country name in the Country field when addresses are standardized or undergo an NCOA update, rather than the 3 digit country code.
- We enhanced the results modal to enable searches for only new addresses for both address standardization and NCOA.

SEE ALSO

- [See Results of National Change of Address Updates](https://help.salesforce.com/s/articleview?id=sfdo.ip_see_results_ncoa_update.htm)
- [See Address Standardization Results](https://help.salesforce.com/s/articleview?id=sfdo.ip_see_address_standardization_results.htm)

## Fixes and Minor Enhancements

Review the fixes and minor enhancements in Data Integrity (version 1.22) in Summer '22.

- We improved accessibility for the **Select Address**, **Scheduled Address Updates**, and **Address Standardization** windows for users on keyboards.
- We enhanced visual representation of the “Loading”, “Green Check mark”, and “Blue Recurring” icons to meet the minimum image contrast ratio requirements.
- We moved all focus-related logic to its own file to allow for increased reusability.
- We now run specified campaign contacts for Address Standardization instead of running all new addresses.