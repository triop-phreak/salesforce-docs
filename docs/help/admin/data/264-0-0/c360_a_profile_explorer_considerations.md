---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 094a85a92cd395d5783a9fc947fe8dbda6dc6376724ad609987544d91338f74b
title: Profile Explorer Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_profile_explorer_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_profile_explorer_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f60330b392f910b23c9dba70909695dec92867bfc96859c3230eca41e9ed5e26
description: When using Profile Explorer or the Data 360 Unified Profile Lightning apps, keep these considerations in mind.
products:
  - Data 360
release: "264"
---
# Profile Explorer Considerations

When using Profile Explorer or the Data 360 Unified Profile Lightning apps, keep these considerations in mind.

- Use Profile Explorer and Unified Profile Lightning apps to show data from data model objects that are part of a unified profile.
- The Last Job Status of the most recent ruleset run of the Identity Resolution ruleset that generated the Unified Profile must be Successful.
- The Profile Explorer individual view and Data 360 Unified Profile Lightning apps only show profile data when you view Unified Individual records from the data space and for the Unified Individual data model object selected during configurations.
- The Data 360 Profile Insights app only shows an result if the configured calculated insight has one dimension and is associated with the Unified Profile selected.
    - To display a calculated insight when viewing a Unified Profile in Profile Explorer, include the UnifiedIndividiual.ssot\_id\_\_c field in the outer query.
- The Data 360 Profile Insights app displays numerical metrics using a graph. If the app was configured to display a non-numeric metrics (for example, text or date metrics), an error is returned because these values can’t be displayed in graph format.