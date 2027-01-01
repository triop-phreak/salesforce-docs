---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6eeb11ac0e2c335dab94ffe06f2f07228b2ab27ca7dc397654ebbf31e54a8a59
title: Troubleshoot Ingestion Errors with Problem Records DLOs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_cdp_2026_spring_problem_records_dlo.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_problem_records_dlo.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9f88a0085aa38dd1098f679d1cb6e0ec821f90d88bc0527cedf2ed22c1665c7
description: Automatically capture and isolate data that fails during the ingestion process with the Problem Records Data Lake Object (DLO). Instead of losing data due to formatting errors or system mismatches, Data 360 isolates these specific records into this DLO for easier troubleshooting.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Troubleshoot Ingestion Errors with Problem Records DLOs

Automatically capture and isolate data that fails during the ingestion process with the Problem Records Data Lake Object (DLO). Instead of losing data due to formatting errors or system mismatches, Data 360 isolates these specific records into this DLO for easier troubleshooting.

**Where:** This change applies to all structured ingest connectors, Web and Mobile App connectors, and Ingestion APIs.

**When:** This feature is available starting in April 2026.

**How:** You can monitor and manage ingestion health through three key areas:

- Data Stream Fields UI: View the specific name of the associated Problem Record DLO.
- Refresh History UI: Track the total count of failed records per ingestion run.
- Data Explorer UI: Inspect the actual content of the Problem Record DLO to identify the root cause of the failures.

#### See Also

- [_Salesforce Help_: Monitoring Data Stream Problem Records](https://help.salesforce.com/s/articleView?id=data.c360_a_datastream_dlo_problem_record.htm&language=en_US)