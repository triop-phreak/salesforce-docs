---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76c222a2f52b6ff8c17ef9619183eb75a36692c72d4428581102442deeef8448
title: Troubleshoot Ingestion Errors with Problem Records DLOs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_spring_problem_records_dlo.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_problem_records_dlo.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1a4a98c4f0875dd78983ce3f6d440c61c5e98191945645254cdf4ac71a382f6
description: Automatically capture and isolate data that fails during the ingestion process with the Problem Records Data Lake Object (DLO). Instead of losing data due to formatting errors or system mismatches, Data 360 isolates these specific records into this DLO for easier troubleshooting.
products:
  - Cross Cloud
release: "262"
---
# Troubleshoot Ingestion Errors with Problem Records DLOs

Automatically capture and isolate data that fails during the ingestion process with the Problem Records Data Lake Object (DLO). Instead of losing data due to formatting errors or system mismatches, Data 360 isolates these specific records into this DLO for easier troubleshooting.

**Where:** This change applies to Data 360 Developer, Enterprise, Performance, and Unlimited editions. Not available in Government Cloud.

**When:** Previously limited to S3, GCS, and Azure Storage, the Spring 2026 update extends support to all structured ingest connectors.

**How:** Monitor and manage ingestion health through three key areas:

- **Data Stream Fields:** View the specific name of the associated Problem Record DLO.
- **Refresh History:** Track the total count of failed records per ingestion run.
- **Data Explorer:** Inspect the actual content of the Problem Record DLO to identify the root cause of the failures.

#### See Also

- [_Salesforce Help_: Monitoring Data Stream Problem Records](https://help.salesforce.com/s/articleView?id=data.c360_a_datastream_dlo_problem_record.htm&language=en_US)