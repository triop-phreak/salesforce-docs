---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5fe8c0fc35e2be4ee6d97c7f33910bd632de4a696948ac0115c70dcd02a8a66e
title: Deploy MQTT Connector Apps in a Cluster
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mqtt3-connector/latest/mqtt3-connector-cluster.md
canonical_url: https://docs.mulesoft.com/mqtt3-connector/latest/mqtt3-connector-cluster
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e0d16075bc27881b83a6990d94cdceacd45ca193da94c636e43e54e26bb006a5
description: MuleSoft Documentation Site
products:
  - MQTT Connector
release: "1.1"
latest: true
---
---
product: MQTT Connector
version: 1.1
is-latest-version: true
---

# Deploy MQTT Connector Apps in a Cluster

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

MQTT broker establishes a connection with a client using its client ID. For example, if the broker
establishes a connection with a client whose client ID is `smart-bentley-123`, and then the broker
receives a new connection with the same client ID, the broker closes the previous connection
(assuming it is stale) and accepts the new connection. This mechanism is known as a client takeover.
MQTT brokers employ this mechanism to prevent situations such as TCP connections reaching a
half-open or invalid state due to a crash in one of the communication ends, which is undesirable.

Because of client takeover, Mule runtime engine (Mule) applications that use MQTT Connector deployed
in a cluster must include a unique client ID for each active node in the cluster. To avoid client
takeovers in this kind of scenario, you can supply these unique IDs either by using the
application-provided client ID generators or by providing your own client ID generator.

## See Also

- [Set a Client ID with MQTT Connector](https://docs.mulesoft.com/mqtt3-connector/latest/mqtt3-connector-client-id)

- [MQTT Connector Examples](https://docs.mulesoft.com/mqtt3-connector/latest/mqtt3-connector-examples)

- [Salesforce Help](https://help.salesforce.com)
