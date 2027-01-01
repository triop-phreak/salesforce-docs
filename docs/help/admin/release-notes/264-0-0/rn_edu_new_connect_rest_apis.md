---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19535492a11604766883c63b0b8296a98af6cd838ff8223bdec366e1e55bdfd1
title: New Connect REST APIs in Education Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_edu_new_connect_rest_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_edu_new_connect_rest_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee9dad3c111c307fadad506fdaa9a64d79fb67e3c9ff58815aaaa1eaa43a0db4
description: Do more with the new Connect REST API resources available in Education Cloud.
products:
  - Cross Cloud
release: "264"
---
# New Connect REST APIs in Education Cloud

Do more with the new Connect REST API resources available in Education Cloud.

Review a student’s financial position with a summary of charges, payments, and outstanding balance for a selected academic interval.

Make a GET request to the new `/connect/education/student-financials/financial-summary/contactId` resource.

New response body: Student Financial Summary

Get an itemized breakdown of a student’s academic charges, including associated products and settlement statuses.

Make a GET request to the new `/connect/education/student-financials/academic-charges/contactId` resource.

New response body: Student Academic Charges

Retrieve a student’s invoices with amounts and due dates, optionally filtered by academic interval and settlement status.

Make a GET request to the new `/connect/education/student-financials/academic-invoices/contactId` resource.

New response body: Student Academic Invoices