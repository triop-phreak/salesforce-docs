---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9734e8d8daa6657d639993a0f81cc2e668269c124c5cd0fcb041fe2c0d6e9370
title: Example of an Export to Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_measure_code_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_measure_code_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1b11ffe42edc7bd5d18af253164214526a5448a832ae2411aece60fef3c5ed5
description: See an example of how adding a measure code to your Data 360 export configuration resets the watermark and re-exports all data from the start date.
products:
  - Consumer Goods
release: "264"
---
# Example of an Export to Data 360

See an example of how adding a measure code to your Data 360 export configuration resets the watermark and re-exports all data from the start date.

This update ensures that the export includes the changes.

This example shows this use case.

- **Initial Configuration:**
    - You set up the RTR Real-Time Reporting (RTR) metadata for the Data 360 Promotion writeback KPI export with the following parameters:
        - **dateFrom** = 2023-01-01
        - **measures** = \["VOLU", "PRIC"\]
    - You are exporting data starting from January 1, 2023, and you are interested in two measure codes: "VOLU" (Volume) and "PRIC" (Price).
- **First Export:**
    - You run the export process, and the system exports the data for the measure codes "VOLU" and "PRIC" to the Data 360.
    - After the export, the system sets a watermark to keep track of the latest processed timestamp. For example, the watermark is set to 2025-11-01T00:00:00. This indicates that data with a last modified timestamp up to November 1, 2025, has been exported.
- **Configuration Change:**
    - You decide to add a new measure code to the RTR configuration:
        - **measures** = \["VOLU", "PRIC", "MONE"\]
    - Now, you are interested in exporting three measure codes: "VOLU", "PRIC", and "MONE".
- **Impact of Configuration Change:**
    - Because you have changed the set of measure codes by adding "MONE", the system resets the export watermark to null. This means the system no longer remembers the last processed timestamp.
- **Next Export Run:**
    - During the next export run, the system starts exporting data for all three measure codes ("VOLU", "PRIC", and "MONE") from the beginning, 2023-01-01.
    - This happens even though "VOLU" and "PRIC" were already exported up to November 1, 2025. The system treats the change in measure codes as a new configuration and starts the export process from scratch for all specified measure codes. The system updates the record if the rowid values match. Otherwise, the system creates a record.