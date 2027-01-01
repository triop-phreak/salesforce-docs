---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a69714179ecaee37212992baeb015d691396949ef837e31c9fab8fa940742d8
title: Synchronized Data Source Row Count and Progress Information
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_cab_synchronized_data_source_row_count_and_progress_information.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_cab_synchronized_data_source_row_count_and_progress_information.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f0023636a7159e146212c353c1fc95f881504ce3b7cd8eaae95110bacb931b5
description: Each synchronized entity in Contact Builder includes a status bar for the synchronization process.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Synchronized Data Source Row Count and Progress Information

Each synchronized entity in Contact Builder includes a status bar for the synchronization process.

- Populating—The Row Count field shows the updated number of rows in the synchronized data source. The progress bar shows the overall progress of the synchronization. You can’t access the synchronized data source information until the process completes. The population process doesn’t synchronize updated information from the Sales or Service Cloud until the initial synchronization completes.
- Field Updating—The Row Count field shows the current number of rows in the synchronized data source. The progress bar shows the number of rows updated with the new field in the Marketing Cloud Engagement.
- Refreshing—The Row Count fields show the updated number of rows in the synchronized data source. The progress bar shows the overall progress of the synchronization. You can access the synchronized data source during the operation. The population process doesn’t synchronize updated information from the Sales or Service Cloud until the synchronization completes.

Long-running processes display a start time for the synchronization process to help you understand and evaluate the estimated completion time.