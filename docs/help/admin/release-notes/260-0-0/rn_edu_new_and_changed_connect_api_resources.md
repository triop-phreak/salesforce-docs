---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a84ad4109032bba2ee2bc2aff67950459a172696c227c5e747032a54c6f3382d
title: New Connect REST APIs for Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_edu_new_and_changed_connect_api_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_edu_new_and_changed_connect_api_resources.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0558541c31b11288f117be566c1ac88a2d8a2da7d840d13d9009121d6fa2308f
description: Do more with the new Connect REST APIs for Education.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New Connect REST APIs for Education

Do more with the new Connect REST APIs for Education.

Retrieve details of the equivalency between external and internal learnings

Make a GET request to the `/connect/education/academic-operations/learning-equivalency` resource.

New response body: Learning Equivalency Result

Retrieve specific academic equivalency details using a unique identifier

Make a GET request to the `/connect/education/academic-operations/learning-equivalency/learningEquivalencyId` resource.

New response body: Learning Equivalency Item