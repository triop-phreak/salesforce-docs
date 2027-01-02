---
product: VM Connector
version: 2.0
is-latest-version: true
---

# VM Connector Dynamic Routing Example

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can use expressions to have a generic flow that sends messages to different queues depending on
certain conditions. For instance, you can make [the publish and listen example](vm-publish-listen)
more interesting by also using an expression in the `queueName` attribute.

Suppose that the JSON object that you get through the HTTP connector includes a destination object
that maps directly to the name of the queue to which you need to write. You can do the following:

```xml
<flow name="publish">
    <http:listener path="/json-here" allowedMethods="POST" config-ref="httpListener" />
    <vm:publish queueName="#[payload.destination]">
        <vm:content>#[payload.body]</vm:content>
    </vm:publish>
    <logger/>
</flow>
```
