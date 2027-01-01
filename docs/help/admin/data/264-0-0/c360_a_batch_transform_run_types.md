---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3954921a33eb56df152eff5cf9533f3bcfd70cbb0ed572da8ec192467f51aa7c
title: Batch Data Transform Run Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_batch_transform_run_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_run_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4d55140104639f9ddc0347b6075232a2f90278f8097edfef39ce039cd6fe62c
description: A batch data transform runs in either incremental or full mode. During an incremental run, the transform applies only to input data that has been added, updated, or deleted. These changes can occur through a data stream or from the target of another batch data transform that runs incrementally. A full run processes both new and existing data. You can’t configure the run type. The batch data transform selects the run type based on specific criteria.
products:
  - Data 360
release: "264"
---
# Batch Data Transform Run Types

A batch data transform runs in either incremental or full mode. During an incremental run, the transform applies only to input data that has been added, updated, or deleted. These changes can occur through a data stream or from the target of another batch data transform that runs incrementally. A full run processes both new and existing data. You can’t configure the run type. The batch data transform selects the run type based on specific criteria.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note A transform run will be skipped if the source data or transform remains unchanged from the previous run.

## Incremental Runs

These criteria are required for an incremental run.

- The transform is scheduled.
- Updates to input data are less than 5% of the total amount of data.
- The data input objects are DLOs or DMOs.
- For DMO inputs, the primary key field is mapped to a primary key field in one of its DLOs.
- When Replace is selected for the output Write Mode
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note When selecting "Replace" as the output Write Mode, an attempt is made to run the transform in incremental mode. When the transform runs in incremental mode, it upserts or deletes only the changes records, it doesn’t replace them. Only changes from input sources from previous successful runs are loaded and the data is then merged to the output node. When the transform doesn’t qualify for incremental, it runs in full mode.

An incremental run supports these functions.

- Buckets
- Edit attributes
- Drop columns
- Filters
- Single-row formulas
- Data type conversion transformations—Text to Date, Text to Number, Number to Text
- Date transformations—Add or Subtract Days or Months, Date Difference, Extract
- Number transformations—Fill
- Text transformations—Trim, Substring, Split, Uppercase, Lowercase, Replace, Format Date

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)

Important

During certain scenarios, data drift can cause duplicate or incorrect records in incremental transform output. Data drift is corrected in the next full run. See [Data Drift in Incremental Runs](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_data_drift.htm&release=264.0.0&type=5 "When running a batch data transform in incremental mode, data drift can cause output objects to include changed records instead of filtering them out or replacing them. Data drift is corrected in the daily scheduled ‌full run.").

## Full Runs

A transform with these features requires a full run.

- Manual runs triggered by a flow or initiated by clicking Run Now
- Aggregations
- Multi-row formulas
- Joins
- Updates to more than 5% of the total amount of data
- When Upsert is selected for the output Write Mode
- When external DLOs or DMOs are used as input sources

A full run always occurs after these actions, even if the transform meets the criteria to run incrementally.

- Edit a transform
- Update the input DMO mappings
- Rebuild the input data object

To mitigate drift, a full run always occurs on the first scheduled run of the day for all transforms. Drift occurs when results that previously satisfied filter conditions continue to display after they no longer match the updated conditions. The daily full run corrects this issue.

- **[Data Drift in Incremental Runs](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_data_drift.htm&release=264.0.0&type=5)**  
    When running a batch data transform in incremental mode, data drift can cause output objects to include changed records instead of filtering them out or replacing them. Data drift is corrected in the daily scheduled ‌full run.

#### See Also

- [_Salesforce Help_: Data Drift in Incremental Runs](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_data_drift.htm&release=264.0.0&type=5 "When running a batch data transform in incremental mode, data drift can cause output objects to include changed records instead of filtering them out or replacing them. Data drift is corrected in the daily scheduled ‌full run.")