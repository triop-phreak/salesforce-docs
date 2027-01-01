---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9508def280dee01ee92b8ea0fb13edd11fe7b2d022760269cab4c3344d50a623
title: Send Logging Best Practices and Tips
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_send_logging_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_send_logging_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6195af9d5e17879f9b6d166d33fda8ce6374b749a8634746d1e440f635d32778
description: Here’s a list of best practices for send logging in Marketing Cloud Engagement. Follow all general data extension best practices for send logging data extensions as well.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Send Logging Best Practices and Tips

Here’s a list of best practices for send logging in Marketing Cloud Engagement. Follow all general data extension best practices for send logging data extensions as well.

- Use send logging to retain information that can change after a send occurs and can affect reporting. Send logging captures send-time values for reports, extracts, and tracking data.
- Use data retention to limit the amount of data stored. Limit data storage to 10 days.
- Add 10 or fewer custom fields to the send log.
- Minimize the size of the fields used in a send log to the size required for the expected data.
- Limit the number of activities concurrently using a data extension. For example, schedule a query activity or report that is reading from the send log to run at a different time than a send that uses the Send Log. You can also use a query activity to move data from an active send log to an archive data extension, as necessary.
- Dates added are in UTC-6.
- Data is rendered correctly if you use the default settings for the data extension send logs. The send log can fail if you add custom fields for the data extension send logs.
- To record the new send log, ensure that you pause, republish, and restart triggered sends and Journey Builder triggered sends. Consider creating a Journey Builder send depending on the number of email or mobile sends activities and journeys.
- The send log can contain duplicate records of a single message due to sending issues. Design your queries to address these potential duplicate records when you use a send log data extension.

#### See Also

- [Create an SMS Send Logging Data Extension](https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_sms_sendlogging_de.htm&release=264.0.0&type=5 "Create a data extension in Email Studio to store SMS send log data.")