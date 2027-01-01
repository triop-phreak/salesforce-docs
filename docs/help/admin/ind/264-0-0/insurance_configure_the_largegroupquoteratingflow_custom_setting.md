---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4d9fadd91443a47bab24119c41462b0fc8eb05b6ff0bb863f0077d82f47193d
title: Configure the LargeGroupQuoteRatingFlow Custom Setting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_the_largegroupquoteratingflow_custom_setting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_the_largegroupquoteratingflow_custom_setting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed5ab07638d24840b8a533883c789cddeb62ecb5ef55fb0dbff92cac7babffa2
description: To store the name of the census rating flow for summary census rating scenarios, create a custom setting.
products:
  - Insurance
release: "264"
---
# Configure the LargeGroupQuoteRatingFlow Custom Setting

To store the name of the census rating flow for summary census rating scenarios, create a custom setting.

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. Next to General Settings, click **Manage**.
3. Click **New**.
4. For **Name**, enter LargeGroupQuoteRatingFlow. For **Value**, enter the API name of the flow you configured in [Configure the Finish Processing Census Rating Flow](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_the_finish_processing_census_rating_flow.htm&release=264.0.0&type=5 "Use this flow to finish processing a rating batch job, update the rating request status, and send a status notification.").