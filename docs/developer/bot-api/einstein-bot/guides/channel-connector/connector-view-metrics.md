---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 827bb4f866a02d4d6d675c26f0125b6c0ea7eb16d1fdc3e48384c92c66ae0bf8
title: View and Publish Metrics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/bot-api/einstein-bot/guides/channel-connector/connector-view-metrics.md
canonical_url: https://developer.salesforce.com/docs/service/einstein-bot-api/guide/connector-view-metrics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1a41a729eb73023d579fa92727989ea228d4d21c36a9b61164e5adcc927959d
products:
  - Salesforce Platform
---
# View and Publish Metrics

You can go to `http://<host>:<port>/<baseurl>/actuator/metrics` to view the channel connector framework metrics.

To publish the metrics to an external monitoring system, refer to the instructions for your monitoring system in the [Micrometer doc](https://micrometer.io/docs). See [NewRelicMetricsExportAutoConfiguration](https://github.com/forcedotcom/einstein-bot-channel-connector/blob/master/examples/ui-connector/src/main/java/com/salesforce/einsteinbot/connector/example/NewRelicMetricsExportAutoConfiguration.java) for an example of publishing the metrics to New Relic.
