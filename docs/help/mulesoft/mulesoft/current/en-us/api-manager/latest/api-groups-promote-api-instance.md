---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d75bf61194b54c6b7f0dd7216943332598a70aa4b065c7b8f5aeb4367599d517
title: Promote API Instances in API Groups
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-manager/latest/api-groups-promote-api-instance.md
canonical_url: https://docs.mulesoft.com/api-manager/latest/api-groups-promote-api-instance
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5367e14d3cf9e0c3924a33c7f7ca84e127367206aa43526f1c469a177e610d9d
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

# Promote API Instances in API Groups

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can promote an API Group instance from one environment to another, for example, sandbox to
production. When you promote an API Group instance, the source environment of the instance remains
unchanged. However, the destination environment changes by creating the API Group instance that is
being promoted.

The API instances of the promoted API Group instance might differ from the original group instance,
but the definition (related assets) remains the same.

## Task Prerequisites

Before you begin, ensure that you have:

- Obtained the API Group Administrator permissions to be able to promote an API Group instance

- Verify that the APIs in the API Group instance that you want to promote are already present in the
  destination environment

  For example, if the API Group instance that you want to promote contains the Facebook API, the
  destination environment must already have the Facebook API in that environment type.

To promote an API Group instance:

1.  Navigate to **Anypoint Platform** > **API Manager**.

2.  Click **API Groups** > **Promote from environment**.

3.  From the **Source Environment** list, select the environment of the API you want to promote.

4.  From the **API Group** list, select the API Group to which the API instance belongs.

5.  From the **API Group version** list, select the version of the API Group to which the instance
    belongs.

6.  From the **API Group instance** list, select the API Group instance that you want to promote.

7.  Optionally, select the **Import default limits from existent SLA Tiers** checkbox if you want to
    include the SLA tiers when promoting from source to destination environment.

    Note that only the default limits of every tier is promoted.

8.  Click **Promote**.
