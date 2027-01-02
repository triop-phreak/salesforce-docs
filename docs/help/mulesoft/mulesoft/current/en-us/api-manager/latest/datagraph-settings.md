---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a55d7712caf5e9aa8f61383f2c7e01b9ffb7c1eee4b11334ac3e1efbf77c4db2
title: Anypoint DataGraph Administration Settings
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-manager/latest/datagraph-settings.md
canonical_url: https://docs.mulesoft.com/api-manager/latest/datagraph-settings
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 24855ea28e4b039c34919481f9454eb0d2e29047cc733e5650404502b6db8335
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
---
product: API Manager
version: 2.x
is-latest-version: true
---

# Anypoint DataGraph Administration Settings

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

On the DataGraph Administration settings page, you can select environments, view and edit endpoints,
configure policies, and configure client providers:

![The illustration shows the Anypoint DataGraph Administration page](/mulesoft/current/en-us/api-manager/latest/_images/datagraph-settings.png)

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td><strong>Switch Environment</strong> control. Click the control to see a list of environments you have added to your organization. Select an environment to switch.</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td><strong>Consumer endpoint</strong> edit options. To edit the current endpoint, click the <strong>Edit consumer endpoint</strong> icon. To revert to the system-generated endpoint, click the <strong>Revert</strong> icon.</td></tr><tr><td><i data-value="3"></i><b>3</b></td><td><strong>DataGraph Policies</strong> configuration options. You can choose to restrict requests to your unified schema from registered client applications only, set SLA-based rate limiting for requests, or allow requests from anyone with access to the unified schema’s endpoint.</td></tr><tr><td><i data-value="4"></i><b>4</b></td><td><strong>DataGraph external client providers</strong> control. To see a list of external client providers previously configured by your organization administrators, click the control. Select a provider from the list. To run queries in Anypoint DataGraph, obtain proper credentials from the external client provider.<div><p>If your administrators haven’t configured any external client providers, this item is not available.</p></div></td></tr></tbody></table>

## See Also

- [Permissions for Anypoint DataGraph](https://docs.mulesoft.com/datagraph/permissions)

- [Anypoint DataGraph Supported Authentication Methods](https://docs.mulesoft.com/datagraph/security)
