---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0b5a1403a7b929efca08a973f7d71ad19f080c6413b72a5866987c6971ad5e1
title: Displays by Item Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pb_displays_by_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pb_displays_by_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5671573bc97d5542182e1e42cda292fc5efaed8ad5f0487696882a5121341b55
description: Retrieve a report in Einstein Recommendations that displays the number of email recommendations by product code. This report is accessible through the email tab in Email Recommendations reporting.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Displays by Item Report

Retrieve a report in Einstein Recommendations that displays the number of email recommendations by product code. This report is accessible through the email tab in Email Recommendations reporting.

This report lists each product code, and the number of the times the product was recommended for each email recommendation configuration and job ID. You can select a data range to view. To associate the job ID and recommendation, the email recommendation image must include a URL parameter named sfmc\_j with the email job ID as the value.

Follow these steps to enable tracking for this report.

1. In Einstein Recommendations, navigate to the Admin tab and click **Implementation**.
2. Scroll to the bottom of the page.
3. Select **Activate Email Logging**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)

Note Allow 24 hours for the system to collect data for this report.