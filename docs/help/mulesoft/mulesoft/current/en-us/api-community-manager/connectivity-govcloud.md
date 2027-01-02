---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c775bafbe1d0f7f2a69dde65ac765b1dbe3ee3c8aa5fcf30dd8874eeb98fadce
title: Connectivity with MuleSoft Government Cloud
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-community-manager/connectivity-govcloud.md
canonical_url: https://docs.mulesoft.com/api-community-manager/connectivity-govcloud
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ad42400073410172d34bef7c2b59367f621a0d05e81d0db624da3b004110ba94
description: MuleSoft Documentation Site
products:
  - API Community Manager
latest: true
---
---
product: API Community Manager
---

# Connectivity with MuleSoft Government Cloud

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use Anypoint API Community Manager to create developer communities that surface APIs from Anypoint
Platform organizations in the MuleSoft AWS Government Cloud environment. In this deployment model,
your developer community runs on the standard API Community Manager product in the commercial cloud
environment. Your community connects to your MuleSoft Government Cloud organization as an external
system to retrieve the specific information you want to make available outside your FedRAMP
authorization boundary for your public API community, such as API documentation.

In this model, you have full control of what data in your MuleSoft Government Cloud organization is
accessible to the API Community Manager product in the Salesforce commercial cloud environment. The
MuleSoft Government Cloud data control documentation page shows how to configure these detailed data
access controls.

For compliance with FedRAMP regulations on handling support cases associated with API Community
Manager when connected to your MuleSoft Government Cloud organization, any support case that
requires access or interaction with your MuleSoft Government Cloud organization data is handled by
the MuleSoft support team following FedRAMP requirements. Support cases that do not require access
to your MuleSoft Government Cloud data (such as those related to look and feel, branding, CMS
articles, and forums on your public developer community) are handled through API Community Manager
standard support processes.

## Limitations

API Community Manager supports MuleSoft Government Cloud with a few limitations.

The following search options are visible but not functional for MuleSoft Government Cloud in the
latest version of API Community Manager:

- Search in API Specifications

- Search in API Documentation Pages

- Search in Custom Fields

- Enable Advanced Links

## See Also

- [MuleSoft Government Cloud Data Control](https://docs.mulesoft.com/api-community-manager/govcloud-data-control)
