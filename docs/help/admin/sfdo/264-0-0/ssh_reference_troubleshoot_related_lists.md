---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e072c06f7eb07f6121f2af32ceaed107ccbe104f3350fa0542807f23832a6d7
title: Troubleshoot Related Lists That Don't Display
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_reference_troubleshoot_related_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_reference_troubleshoot_related_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68a0e6871b26c7a9230ca1b67b663c83814fc0b990d5f6118bd6f285a6840741
description: Learn how to solve the problem of related lists not showing in Student Success Hub.
products:
  - Nonprofit
  - Education
release: "264"
---
# Troubleshoot Related Lists That Don't Display

Learn how to solve the problem of related lists not showing in Student Success Hub.

If a related list isn't appearing on a Lightning page (such as Success Plans), check the page layout for that object for the user's profile that can't see it. Many of the EDA or K-12 Architecture Kit related lists on the Student Record Case Lightning page actually point to data related to the parent Contact—not the Case. This means the related list also needs to be included on the _Contact_ page layout assigned to the user.