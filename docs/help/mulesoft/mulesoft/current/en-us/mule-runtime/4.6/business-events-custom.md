---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dab7eb8b6a45d6799be9e21364b5952ff64b4270b571139fdf16c23814a51a1b
title: Custom Business Event Component
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/4.6/business-events-custom.md
canonical_url: https://docs.mulesoft.com/mule-runtime/4.6/business-events-custom
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fb2199c57a548a463a1b021493ffa62c321f73262a612411ebc47ca7fc571368
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.6"
latest: false
---
---
product: Mule Runtime
version: 4.6
---

# Custom Business Event Component

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use the Custom Business Event component (`tracking:custom-event` element in the XML view) to add
metadata and Key Performance Indicators (KPIs) to your flow. Configure the component as follows:

1.  Click the **Mule Palette** tab in Anypoint Studio.

2.  Drag **Custom Business Event** to any point of your flow.

3.  Open the component properties view and specify values for **Display Name** and **Event Name**:

    ![custom-business-event](/mulesoft/current/en-us/mule-runtime/4.6/_images/mruntime-custom-business-event.png)

You can also configure Key Performance Indicators (KPIs) to capture information from the message
payload:

- In the UI:

  1.  Click the plus button (![2%](/mulesoft/current/en-us/mule-runtime/4.6/_images/green-plus-icon.png)) inside **Key Performance
      Indicators**.

  2.  Configure **Name** and **Expression / Value**:

      ![business-events-kpi](/mulesoft/current/en-us/mule-runtime/4.6/_images/mruntime-business-events-kpi.png)

- In the XML:

  1.  Add a child `tracking:meta-data` element to the `tracking:custom-event`.

  2.  Configure the `key` and `value` attributes inside `tracking:meta-data`:

      For example:

      ```xml
      <tracking:custom-event doc:name="Custom Business Event" event-name="New order">
      			<tracking:meta-data key="order-id" value="#[payload.order.header.orderID]" />
      </tracking:custom-event>
      ```

For your KPIs, use names that are easy to search for in the Anypoint Runtime Manager interface, and
use a representative value, which can be any Mule expression:

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Expression / Value</th></tr></thead><tbody><tr><td><div><div><p><code>employee-id</code></p></div></div></td><td><div><div><p><code>#[payload['ID']]</code></p></div></div></td></tr><tr><td><div><div><p><code>employee-email</code></p></div></div></td><td><div><div><p><code>#[payload['Email']]</code></p></div></div></td></tr><tr><td><div><div><p><code>employee-git-id</code></p></div></div></td><td><div><div><p><code>#[payload['GITHUB_ID']]</code></p></div></div></td></tr><tr><td><div><div><p><code>price</code></p></div></div></td><td><div><div><p><code>700</code></p></div></div></td></tr><tr><td><div><div><p><code>price-after-discount</code></p></div></div></td><td><div><div><p><code>#[vars.price]</code></p></div></div></td></tr><tr><td><div><div><p><code>order-id</code></p></div></div></td><td><div><div><p><code>#[payload.order.header.orderID]</code></p></div></div></td></tr></tbody></table>

## See Also

[Business Events](https://docs.mulesoft.com/mule-runtime/4.6/business-events)
