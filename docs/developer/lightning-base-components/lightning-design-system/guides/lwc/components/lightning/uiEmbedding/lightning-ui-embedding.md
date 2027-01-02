---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c912f4fd97eafdc1ff5c6ecf61a6c114d553edbd81cbf99b9b3d061fd92c6371
title: UI Embedding
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/lwc/components/lightning/uiEmbedding/lightning-ui-embedding.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-ui-embedding.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9363919d7831754dd90cc4a977bc498f39dd8310e7489044e04c799080b1ee9
products:
  - Salesforce Platform
---
# UI Embedding

**`lightning-ui-embedding`**

Embeds an external web application in a sandboxed iframe and manages a secure, bidirectional bridge between the host page and the embedded app.

**For Use In**

Lightning Experience


**Develop**


`lightning-ui-embedding` creates the iframe, applies the sandbox tokens you specify, and negotiates a bootstrap handshake with the embedded document. After the handshake completes, the host and the embedded app can exchange UI state and
custom events over a `MessageChannel`. Communication uses `postMessage`, so the
embedded document can either use the Salesforce embedding SDK or send the
handshake messages directly.

For more information, see the [Salesforce Microfrontend (UI Embedding) Developer Guide](https://developer.salesforce.com/docs/platform/microfrontend/guide).



**Specifications**



