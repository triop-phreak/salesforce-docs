---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 508752e977602077333f1c2324f2f83b6dcc982f329481f0a86113b64bf7c4f0
title: What-If Analyzer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_anb_eef_what_if_analysis.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_anb_eef_what_if_analysis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0baba15ba9d396f70b26837732742c3fc83664d8b7eceef672ab5cee8ae21831
description: Test future saturation levels corresponding to message frequency using the What-If Analyzer on the Einstein Engagement Frequency dashboard. The goal is to maximize the On Target contacts in your business unit. Use the bar chart to predict how many contacts you can move from Saturated or Undersaturated to On Target.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# What-If Analyzer

Test future saturation levels corresponding to message frequency using the What-If Analyzer on the Einstein Engagement Frequency dashboard. The goal is to maximize the On Target contacts in your business unit. Use the bar chart to predict how many contacts you can move from Saturated or Undersaturated to On Target.

Choose one of the dropdown menu options, and use the bar graph to view scenarios. Based on a 7-day outlook, Einstein Insight recommends the optimal number of messages to send to move contacts to On Target. Click the graph bars for details including the number of contacts in each saturation level based on the number of messages for the bar you chose. The number of messages on the bar is the number of messages to send to the source segment you selected in the dropdown. For example, if you chose Undersaturated to On Target, the number on the bar graph indicates the number of messages to send to the Undersaturated contacts.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_example.png)

Example You want to determine how many messages to send to your Undersaturated contacts to move them to On Target. Einstein recommends sending three more messages within 7 days of the last update. For comparison, you click other message numbers in the bar graph to see the projected results. After you determine the optimal number of messages to send, add a frequency split in the journey and add the optimal number of messages.