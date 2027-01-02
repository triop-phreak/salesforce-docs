---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fb4ce414adc4913303b89284fcb552d0583b8d5f8b2317f28abc81bb3cf961b
title: Relate ENS Sent Events to Engagement Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/ens-sent-to-engagement.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ens-sent-to-engagement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6a92dbe41e839dd19ef6b9211f4123c73d6375212243921c60d6e21f98d99af
products:
  - Marketing Cloud Engagement
---
# Relate ENS Sent Events to Engagement Events

A key objective of the Event Notification Service is to normalize data from sent events by correlating the transactional API request messageKey (the ID you use to specify a unique message) to an engagement event. For this example, we will be using SQL Server, but the way you implement this in your own system will depend on your event storage design.

1.  Create a table to store sent event

2.  Create a table to store engagement events

3.  With both send events and engagement events, extract the composite data and concatenate the jobId, batchId and subscriberId.

    ```
    For example, if your composite object looks like this "composite":{ "jobId": "2001070","batchId": "4153","listId": "44609","subscriberId": "1251508322"}, the resultant concatenation could look like 2001070.4153.1251508322.
    ```

4.  Store the concatenated value in its own column on each table, such as "SFMC_CompositeKey".

5.  Join your data on the concatenated values to normalize the send events to your engagement events. For example, if Open engagement events are stored in a table named "EmailOpen" and Sent events are stored in a table named "EmailSent", you can find the related send and engagement events by using the following pseudo-query.



```
SELECT
  EmailSent.messageKey as 'LocalIdentifier',
  EmailSent.SFMC_CompositeKey as 'SFMCIdentifier',
  EmailOpen.timestampUTC as 'OpenDate_UTC'
FROM
  EmailSent
JOIN
  EmailOpen
  ON EmailSent.SFMC_CompositeKey = EmailOpen.SFMC_CompositeKey
```
