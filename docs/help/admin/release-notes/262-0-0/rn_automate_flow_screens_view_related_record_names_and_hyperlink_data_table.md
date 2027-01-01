---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39a7005ede55e32048ed1d38523776db0189220515b9c91d204126d3bdf4ec2d
title: View Related Record Names and Open the Related Record from Data Table Lookup Columns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_flow_screens_view_related_record_names_and_hyperlink_data_table.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_screens_view_related_record_names_and_hyperlink_data_table.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9bac3576b57e0440d913d51b766cd83104ae3217540557edfc38bcf4bafbf84f
description: Display a human-readable record name instead of a Salesforce ID at run time when your Data Table column is a lookup field. Additionally, choose to make the related record name a hyperlink that opens the related record in a new browser tab at run time. You can view and navigate to the related record's page without complex workarounds.
products:
  - Cross Cloud
release: "262"
---
# View Related Record Names and Open the Related Record from Data Table Lookup Columns

Display a human-readable record name instead of a Salesforce ID at run time when your Data Table column is a lookup field. Additionally, choose to make the related record name a hyperlink that opens the related record in a new browser tab at run time. You can view and navigate to the related record's page without complex workarounds.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Essentials, Pro Suite, Professional, Enterprise, Performance, Unlimited, and Developer editions. This change also applies to [Aura, LWR, and Visualforce sites](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&type=5&language=en_US) accessed through Lightning Experience and Salesforce Classic in Enterprise, Performance, Unlimited, and Developer editions.

**How:** In a screen flow, add or edit a Data Table component. To view the name of a related record instead of its ID, select **Show related record name**. To make the column a hyperlink and open the related record in a new tab directly from the Data Table at run time, select **Link to record**. Both these fields are selected by default.

![Display Options for the lookup field with the Show related record name and Link to record selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/automate/rn_automate_display_record_name.png)

In this example, the Data Table displays a list of cases with the Account ID and Contact ID lookup fields. Show related record name and link to record options are selected in the first table (1).

![The Account Name and Contact Name fields showing hyperlinked related record names](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/automate/rn_automate_lookup_with_record_name.png)

In the second table (2), show related record name is selected, but link to record isn’t selected.

![The Account Name and Contact Name fields showing related record names](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/automate/rn_automate_lookup_with_record_name_no_link.png)

In the third table (3), show related record name and link to record are deselected.

![The Account Name and Contact Name fields showing Salesforce IDs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/automate/rn_automate_lookup_without_record_name_and_link.png)

#### See Also

- [_Salesforce Help_: Data Table Screen Input Component](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp_data_table.htm&type=5&language=en_US)