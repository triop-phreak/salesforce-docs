---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f9752f2e25299f45ab527ddf9827086cb9fc85577125a08ebac7dea9378ed0ee
title: "Introduction to Mule 4: Connectors"
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/4.3/intro-connectors.md
canonical_url: https://docs.mulesoft.com/mule-runtime/4.3/intro-connectors
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5a46883248ce0a70e4069fa5c9d24b0ed7a48db698fb51502999d80012038d11
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.3"
latest: false
---
---
product: Mule Runtime
version: 4.3
---

# Introduction to Mule 4: Connectors

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Mule 3 offered two ways of connecting to systems: transports and connectors. Transports used the
concept of inbound and outbound endpoints to send data. Connectors used the concept of operations to
invoke systems, for example, `<http:request>` or `<db:select>`.

In Mule 3, MuleSoft started to replace some of these transports through the new HTTP and Database
connectors. Mule 4 completes this change by completely standardizing the approach so that all
connectivity is built as connectors. This change improves the consistency and usability of
connectors, and it enables more powerful connectors.

## Independent Release Cycles for Core Connectors and Modules

Another big difference is how the connectors are shipped and released. In Mule 3, a number of
connectors/transports were part of the Mule Runtime distribution (for example, File, Ftp, Sftp,
HTTP, Database, JMS, XML, Validations, and so on). To get fixes and enhancements to any of these
connectors, it was necessary to wait for the next Mule Runtime release. Meanwhile, other connectors
(typically the SaaS connectors) were shipped and released independently (for example, Salesforce,
Workday, ServiceNow, SAP, and so on).

Mule 4 standardizes the latest model. The Mule 4 distribution ships with no connectors or modules.
Instead, each application includes the modules it needs. This approach has the following advantages:

- Faster innovation in core modules/connectors because all connectors have their own release cycle.
  New features and bug fixes can become available without the need to wait for the next Mule Runtime
  release.

- Ability for different apps to use different versions of the same module. This allows for easier
  adoption of new releases without the need to run a full regression on applications that don’t
  require the upgrade.

- Consistent approach.
