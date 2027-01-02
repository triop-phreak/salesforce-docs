---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: af3f79138c48c7fe38b6c0d4d5de7d422fc33b8aa99d1d1dc8ea47140705fa92
title: Using Aggregators in a Cluster
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/aggregators-module/1.0/aggregators-cluster.md
canonical_url: https://docs.mulesoft.com/aggregators-module/1.0/aggregators-cluster
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 60eb97ad7e479028b640d83f7e554b4b6305f7c6d0c039a734673569c92fc675
description: MuleSoft Documentation Site
products:
  - Aggregators Module
release: "1.0"
latest: false
---
---
product: Aggregators Module
version: 1.0
---

# Using Aggregators in a Cluster

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

> [!IMPORTANT] Aggregators don’t work with multiple workers and a persistent object store because
> clustering isn’t available in CloudHub.

Aggregators Module works in a cluster out-of-the-box environment. However, to prevent an unexpected
behavior consider the following:

When an asynchronous aggregation is defined and the first element arrives, it is scheduled in the
primary node of the cluster. Because new values can arrive in any node of the cluster, we need a way
to notify and make the primary node schedule that aggregation. To do that, another task in the
primary node periodically determines whether it is necessary to schedule a new aggregation or not.
This can lead to a problem if the interval between checks for new aggregation scheduling is much
longer than the actual timeout of the aggregation, because the aggregation could be over before it
is scheduled, or there might be errors in the time computation.

To avoid this issue, configure the frequency at which the primary node checks for new aggregations
to schedule. Define this value using either:

- The global configuration property `mule.aggregatorsSchedulingPeriod` (in milliseconds)

- The system property `-M-Dmule.aggregatorsSchedulingPeriod`

For further information about how to configure global or system properties, see the
[configuring properties](https://docs.mulesoft.com/mule-runtime/latest/configuring-properties) documentation.

## See Also

- [Aggregators Module Reference](https://docs.mulesoft.com/aggregators-module/1.0/aggregators-module-reference)

- [Salesforce Help](https://help.salesforce.com)
