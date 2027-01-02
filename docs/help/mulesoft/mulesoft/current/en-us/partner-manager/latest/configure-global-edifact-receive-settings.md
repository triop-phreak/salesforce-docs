---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 73c35bedcd08609a42ccbb6bcb1da6d14c52c9861d6004502e014b9fe248eb03
title: Configuring Global EDIFACT Receive Settings
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/partner-manager/latest/configure-global-edifact-receive-settings.md
canonical_url: https://docs.mulesoft.com/partner-manager/latest/configure-global-edifact-receive-settings
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7f8a8b65aefda88a77ac97318eabb2a7a4252283d6f73bbf40bf636519d14ddd
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
---
product: Partner Manager
version: 2.x
is-latest-version: true
---

# Configuring Global EDIFACT Receive Settings

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

When EDIFACT messages received from your partners do not contain a UNA segment, Partner Manager uses
the delimiters specified in the **Global EDIFACT settings: Receive from partners** window to parse
the received EDIFACT payloads. You define these settings in the host organization’s profile:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Setting</th><th>Description</th><th>Default Value</th></tr></thead><tbody><tr><td><p>Data element separator</p></td><td><p>Data element separator character</p></td><td><p>+</p></td></tr><tr><td><p>Component separator</p></td><td><p>Component element separator character</p></td><td><p>:</p></td></tr><tr><td><p>Repetition separator</p></td><td><p>Repetition separator character</p></td><td><p>*</p></td></tr><tr><td><p>Segment terminator</p></td><td><p>Segment terminator character</p></td><td><p>'</p></td></tr><tr><td><p>Release character</p></td><td><p>Release character</p></td><td><p>?</p></td></tr></tbody></table>

## See Also

[Configuring and Managing a Host Profile](https://docs.mulesoft.com/partner-manager/latest/configure-host)
