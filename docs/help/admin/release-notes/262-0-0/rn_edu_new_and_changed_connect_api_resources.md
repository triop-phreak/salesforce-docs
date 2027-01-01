---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cab60e6aae7121591cb72a819bd0ca7bbca9552f7bc38f27ed7c7a23983f1d4c
title: New and Changed Connect REST APIs for Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_edu_new_and_changed_connect_api_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_edu_new_and_changed_connect_api_resources.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c454989dde7a4ae30e7ad990d8ce8786f034d452c156fa67ac4a0ef7def7c110
description: Do more with the new and changed Connect REST APIs for Education.
products:
  - Cross Cloud
release: "262"
---
# New and Changed Connect REST APIs for Education

Do more with the new and changed Connect REST APIs for Education.

Create learning equivalency rules that map external learnings to your programs and curriculum

Make a POST request to the `/connect/education/academic-operations/learning-equivalency` resource.

New request body: Learning Equivalency Input

New response body: Learning Equivalency Creation

Revise equivalency rules in draft before you activate or publish them

Make a PUT request to the `/connect/education/academic-operations/learning-equivalency/learningEquivalencyId` resource.

New request body: Learning Equivalency Input

Specify the first date the learning equivalency is effective

Use the new startDate property on Learning Equivalency Item responses and on equivalency entries in Learning Equivalency Result responses.

Specify the last date the learning equivalency is effective

Use the new endDate property on Learning Equivalency Item responses and on equivalency entries in Learning Equivalency Result responses.

Specify the lifecycle status of the learning equivalency

Use the new status property on Learning Equivalency Item responses and on equivalency entries in Learning Equivalency Result responses.

Indicate whether the learning equivalency is published

Use the new isPublished property on Learning Equivalency Item responses and on equivalency entries in Learning Equivalency Result responses.

Specify a category for the learning equivalency or for a learning line item in a mapping

Use the new category property on Learning Equivalency Item and Learning Equivalency Result responses, including on equivalency records and on Learning Details nested under Learnings Mapping.

Identify the record type of the learning achievement that groups source or target learnings

Use the new learningAchievementRecordType property on Learnings Mapping objects in Learning Equivalency Item and Learning Equivalency Result responses.

Provide a textual description of a learning line item

Use the new description property on Learning Details objects nested under Learnings Mapping in Learning Equivalency Item and Learning Equivalency Result responses.