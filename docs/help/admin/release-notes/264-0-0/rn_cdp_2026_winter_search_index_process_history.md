---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31fec1ace633207266d0391727db630d5817285b65dec6ee1601527a4280e8f4
title: Track Search Index Rebuild Progress in Process History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2026_winter_search_index_process_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_winter_search_index_process_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 549f7a9fdff22d956d2fef6d5bd61bfe8328588908e8983f348fadba6826f2c8
description: After you click Rebuild on a search index, the Job Status column in Process History shows where the rebuild stands. Previously, a rebuild could run for a long time with no status to confirm that it had started or finished. Job Status shows when incremental indexing pauses, when the rebuild completes, and when incremental indexing resumes.
products:
  - Cross Cloud
release: "264"
---
# Track Search Index Rebuild Progress in Process History

After you click **Rebuild** on a search index, the Job Status column in **Process History** shows where the rebuild stands. Previously, a rebuild could run for a long time with no status to confirm that it had started or finished. Job Status shows when incremental indexing pauses, when the rebuild completes, and when incremental indexing resumes.

**Where:** This change applies to Data 360 in Developer, Enterprise, Performance, and Unlimited editions.

**When:** This feature is available starting December 2026.

**How:** On the search index details page, open **Process History** and review the Job Status column.

After you click **Rebuild**, Job Status shows INCREMENTAL\_PAUSED when incremental indexing pauses, and REBUILD\_STARTED when the full rebuild begins.

When reprocessing finishes, Job Status shows SUCCEEDED, including record and chunk counts, and then REBUILD\_SUCCEEDED. Incremental indexing then resumes, and Job Status shows INCREMENTAL\_RESUMED.

A rebuild is in progress when REBUILD\_STARTED appears and REBUILD\_SUCCEEDED hasn't appeared yet. If the rebuild fails, Job Status shows REBUILD\_FAILED, and the process ends.

#### See Also

- [_Salesforce Help_: View Search Index Status and Process History](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_view_search_index.htm&language=en_US)
- [_Salesforce Help_: Rebuild a Search Index Configuration](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_rebuild_search_index.htm&language=en_US)