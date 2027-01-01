---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66e7b53486e664e893b058a8f904cc924b3ae4a360a5f10d28c35359eb173910
title: Code Profiler Wait Times Removed from CSV Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_code_proflier_wait_times_deprecated.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_code_proflier_wait_times_deprecated.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26c875d02306d64d5c18d28329cb1b6233b0ea7933f7aa88475c0f19cea6aed6
description: Code profiler wait times, which include Wait Time Own and Wait Time Total, are no longer measured. These values have been removed from the B2C Commerce CSV report. The CSV report remains backward compatible.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Code Profiler Wait Times Removed from CSV Report

Code profiler wait times, which include Wait Time Own and Wait Time Total, are no longer measured. These values have been removed from the B2C Commerce CSV report. The CSV report remains backward compatible.

How: The CSV report generated from system job sfcc-export-code-profiler-reports and the CSV report accessible from the Code Profiler Business Manager module maintain these columns, filled with zeros as data.

- total\_wait\_time
- total\_wait\_time\_avg
- own\_wait\_time
- own\_wait\_time\_avg