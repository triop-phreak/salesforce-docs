---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a6d7d8406a0052ec188dc70f34595581193669f111f373dc13489ee0c7b1563
title: Automate HR Workflows with Prebuilt Workday Connectors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_hr_svc_prebuilt_workday_cnctr.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_hr_svc_prebuilt_workday_cnctr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7c80317a10748c048dcf28c7693f1d67bce082b4ea164362dd3af701d1a269c
description: "Run common Workday tasks from your flows with four MuleSoft for Flow: Integration connectors—Workday Organizations, Workday Absence Management, Workday Staffing, and Workday Expenses. These connectors provide ready-to-use actions in Flow Builder for tasks such as looking up organizations, requesting time off for a worker, starting job changes, and creating expense reports. Each connector authenticates with your own Workday connection, so your flows act on the data in your Workday account."
products:
  - Cross Cloud
release: "264"
---
# Automate HR Workflows with Prebuilt Workday Connectors

Run common Workday tasks from your flows with four MuleSoft for Flow: Integration connectors—Workday Organizations, Workday Absence Management, Workday Staffing, and Workday Expenses. These connectors provide ready-to-use actions in Flow Builder for tasks such as looking up organizations, requesting time off for a worker, starting job changes, and creating expense reports. Each connector authenticates with your own Workday connection, so your flows act on the data in your Workday account.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions. To use the Workday connectors, you need only the MuleSoft for Flow: Integration add-on license. You can edit or delete connections only in the Automation Lightning app.

**Who:** To create, view, edit, and delete connections, users need the Manage Integration Connections permission.

**Why:** We recommend the Workday connectors for employee service use cases. Each connector groups related actions so you can add Workday capabilities to a flow without writing a custom integration for every task.

**How:** The Workday connectors use a Bring Your Own Connection (BYOC) model. Instead of a standard connection, each connector reaches your Workday account through a named credential that you set up. In your Workday tenant, register an API client to get a client ID, client secret, and refresh token. Then, in Setup, create a named credential for your Workday account with those values.

After you set up the named credential, open **Flow Builder** and add the Workday actions to your flows from the HR Service Actions category.