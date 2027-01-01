---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ae95f1a53aac46dabd301d7e9a31e8408b405f6867149b67354da1eac489ed2
title: Why am I getting an “obsolete report” error message?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/faq_reports_error_obsolete.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.faq_reports_error_obsolete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 305e8443d50a7e753d1cdedc0dc6f9b382c12afb24c0a20de07d57bc729686a4
description: It’s possible that you’re trying to report on data that isn't available.
products:
  - Cross Cloud
release: "264"
---
# Why am I getting an “obsolete report” error message?

It’s possible that you’re trying to report on data that isn't available.

Data can be unavailable because:

- An object in the report isn't enabled for reporting anymore.
- A lookup relationship used by objects in the report has been deleted or modified.
- An object in the report has been deleted.
- You don't have “View” permissions for an object in the report.