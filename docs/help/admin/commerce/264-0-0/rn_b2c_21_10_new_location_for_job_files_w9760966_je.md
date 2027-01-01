---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6ab6144feae35b231f4b84b0deb1cb82073f85ad5ed17097aecb618e6f6e6f1
title: New Location for Job Files
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_21_10_new_location_for_job_files_w9760966_je.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_21_10_new_location_for_job_files_w9760966_je.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1193e3cb843a9e260d0bbdd2d3344ee05f42cd5ab0c628e5ca4f4d54ede8f45
description: Starting with 21.10 log files of custom and system jobs are created in WebDAV path /Sites/LOGS/jobs/<job name>/<log file name>.log.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# New Location for Job Files

Starting with 21.10 log files of custom and system jobs are created in WebDAV path `/Sites/LOGS/jobs/<job name>/<log file name>.log`.

The old location `/Sites/IMPEX/log` continues to contain log files created before 21.10. Log files from Import, Export, and Batch processes continue to be created in `/Sites/IMPEX/log`.

How: For most use cases no immediate action is required:

- A new WebDAV permission for the path `/Sites/LOGS/jobs` is introduced. All user roles and client IDs that were configured to have access to /Sites/IMPEX/log in 21.9 will gain access to the new folder after migration to 21.10.
- Users of the Folder Browser in Business Manager are guided to the new path.
- Custom-built automation that relies on the log\_file\_name property of the JobExecution document from the Data API 21.8 or lower, to download log files, continues to work.

Before switching to Data API 21.10 adjust automation to use the log\_file\_path property newly introduced in the JobExecution document instead of log\_file\_name.