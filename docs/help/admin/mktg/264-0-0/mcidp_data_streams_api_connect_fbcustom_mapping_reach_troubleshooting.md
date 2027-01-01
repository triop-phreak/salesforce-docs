---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eeac4ed28f623d1bec2e8c318820f787da580de267547167c194cfaaad838e7d
title: Troubleshooting Reach Data for Facebook Ads Custom
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_fbcustom_mapping_reach_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_fbcustom_mapping_reach_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb6da3a6649460e91e7ce324fd61b02d9ea59daeb2304e5f9c4b0f49015ff95f
description: After you set up reach, ensure that all parameters in the Facebook platform match the parameters and granularities set in Marketing Cloud Intelligence Data Pipelines.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Troubleshooting Reach Data for Facebook Ads Custom

After you set up reach, ensure that all parameters in the Facebook platform match the parameters and granularities set in Marketing Cloud Intelligence Data Pipelines.

- **Date Range**—Facebook reach is the number of unique users reached based on the parameters that you set. When comparing the data, select the correct parameters in Facebook. For example, if you set up a 31-day sliding window in Intelligence Data Pipelines, select the 31 days before this date in Facebook. For example, if you select April 2, select 31 days before—March 2 through April 2. Facebook displays how many people you’ve reached by April 2, counting 31 days back.
- **Dimensions & Granularities** —Select the data stream granularity to match the granularity set in Facebook. For example, if you set up a data stream to report reach at a campaign level, select campaign in Facebook.