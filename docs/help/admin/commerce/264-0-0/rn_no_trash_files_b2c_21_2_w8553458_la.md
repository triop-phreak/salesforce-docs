---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ecad21679ffc0439290aa8674a86afa0d7891229494ca5655006e38adde8ca6
title: Deleted Impex and Temp Files No Longer Being Retained in Trash Folders for 30 Days
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_no_trash_files_b2c_21_2_w8553458_la.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_no_trash_files_b2c_21_2_w8553458_la.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52ea26191c9c36bbe46d9e9ab4e839059978010a5cf16942c8d020c061da17a6
description: As previously announced, updated file retention rules are applied to files in the /Logs, /Securitylogs, /Impex, and /Temp folders. During the transition period to these new rules, some instances used /Impex/_trash and /Temp/_trash folders to retain deleted files for 30 days. The transition period ends with the 21.2 release for POD sandbox and primary instances. /Impex and /Temp files are now deleted without first being moved to the _trash folders.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Deleted Impex and Temp Files No Longer Being Retained in Trash Folders for 30 Days

As previously announced, updated file retention rules are applied to files in the /Logs, /Securitylogs, /Impex, and /Temp folders. During the transition period to these new rules, some instances used /Impex/\_trash and /Temp/\_trash folders to retain deleted files for 30 days. The transition period ends with the 21.2 release for POD sandbox and primary instances. /Impex and /Temp files are now deleted without first being moved to the \_trash folders.

New retention policies:

- /Logs: Files are compressed and moved into a subfolder log\_archive after three days. Files are deleted after 30 days.
- /Securitylogs: Files are deleted after 90 days.
- /Impex and /Temp: Files are deleted after 30 days. Use the space in these folders carefully. Delete unnecessary files as soon as possible.

To avoid performance and stability issues, you can’t store more than 100,000 files in a folder. If there are more than 100,000 files in a folder, files are deleted starting with the oldest first. Files are deleted even if the files are newer than the retention period for the folder. The 100,000 limit applies to files in a single folder, not across subfolders.

#### See Also

- [Log File Types](https://documentation.b2c.commercecloud.salesforce.com/DOC3/index.jsp?topic=%2Fcom.demandware.dochelp%2Fcontent%2Fb2c_commerce%2Ftopics%2Fsite_development%2Fb2c_understanding_log_files.html)