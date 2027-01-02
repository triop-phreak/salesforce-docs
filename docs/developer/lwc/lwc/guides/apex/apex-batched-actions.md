---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03be882a315d757e4a731c403b8cbfef99fa40550facfd3e37e7a0c33e92e9b6
title: Batching of Apex Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/apex/apex-batched-actions.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/apex-batched-actions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df15cd118719cbe6faea4e7595b9ce5ee631dc197238a7884e9c6c917cc304d0
products:
  - Salesforce Platform
---
# Batching of Apex Actions

The framework queues up Apex actions before sending them to the server. This mechanism is largely transparent to you when you’re writing code but it enables the framework to minimize network traffic by batching multiple actions into one request (XHR).

The batching of actions is also known as boxcar’ing, similar to a train that couples boxcars together.

The framework uses a stack to track the Apex actions to send to the server. When the browser finishes processing events and JavaScript on the client, the enqueued actions on the stack are sent to the server in a batch.

**note:** The framework returns a 413 HTTP response status code if there are more than 2,500 actions in a boxcar request. If a user sees this rare error, consider redesigning your custom component to follow best practices and reduce the number of actions in a request.
