---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ab1cdcbe6c4f20172e81aaae33412b2f3c4d38be459dada882503e4769559d6
title: Connection-Scoped Transform Deployment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_connection_scoped_transform_deploy.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_connection_scoped_transform_deploy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64e79308edaac24922b38feb4a98ac2b96144efd7ea9428172c8fd868d6d93af
description: A transform packaged in a data kit reads from data lake objects that belong to one connector type and one connection. When you install the data kit, Data 360 resolves that connection and deploys an independent copy of the transform for it.
products:
  - Data 360
release: "264"
---
# Connection-Scoped Transform Deployment

A transform packaged in a data kit reads from data lake objects that belong to one connector type and one connection. When you install the data kit, Data 360 resolves that connection and deploys an independent copy of the transform for it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

A transform packaged in a data kit reads from one or more data lake objects (DLOs). Data 360 limits connection-based deployment to transforms whose source DLOs all belong to the same connector type and the same connection. For example, a transform with two source DLOs of the CRM connector type requires both DLOs to resolve to the same CRM connection, such as the Home connection or another single CRM connection you choose.

This scope applies to every connector type, not only CRM. The same restriction covers DLOs with identical schemas that exist for different connections, such as two separate Jira instances or two different Amazon S3 buckets. You can't add a transform that mixes source DLOs from different connector types or different connections to a data kit. Update a transform to use a single connection before you package it in a data kit.

## One Transform Deployment per Connection

When you install a data kit that contains a transform, provide connection information for each source DLO. Data 360 deploys the transform using that connection and creates an output DLO for it. Installing the same data kit again against a different connection of the same connector type creates a second, independent deployment of the transform with its own output DLO.

This behavior applies across all connector types. For example, installing a data kit against two different CRM connections results in two separate deployed transforms, each reading from its respective connection and writing to its own output DLO. You manage and upgrade each deployed copy independently.

## Connection Inputs for Data Kits with Bundles

When a data kit contains both bundles and transforms, provide a connection input for each bundle. A transform that depends on DLOs included in a bundle deploys using the connection resolved for that bundle. You don't provide a separate connection input for the transform itself.

## Connection Inputs for Transform-Only Data Kits

When a data kit contains only transforms and input DLO references, with no bundles, provide a connection input for each input DLO. Deployment fails if the input DLO for the connection you specify doesn't already exist in the target org. Create the required source DLOs in the target org before you install the data kit.

## Transform Updates

Data kit deployments are upserts. For the same template and the same set of inputs, if the object already exists in the target org, Data 360 updates it. Otherwise, Data 360 creates it. There's no option to push an upgrade from a single template to every deployed copy at once.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example Suppose you deployed a transform twice from a data kit, once for each of two connections. If you then update the transform definition in the data kit, reinstalling the data kit doesn't automatically update both deployed copies. Data 360 matches the inputs you provide at install against the inputs of existing deployed transforms. When the inputs match an existing deployed transform, Data 360 updates that specific transform. When the inputs don't match any deployed transform, Data 360 creates a new one.

- **[Map Inputs and Outputs for a Transform Install](https://help.salesforce.com/s/articleView?id=data.c360_a_map_input_output_tranform_install.htm&release=264.0.0&type=5)**  
    Map each transform input to the data lake object it reads from and each output to the one it writes to. Resolve which connection to use when the same object exists in multiple connections. Mapping ensures that each deployed copy of the transform reads from the connection you intend and writes to its own output, so you can reuse one packaged transform across connections without rebuilding it.