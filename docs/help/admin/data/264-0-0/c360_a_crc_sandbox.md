---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62253315c4fb92ffd823f87cfff1ab9e9b145e28a0224e700648322e95cf42e5
title: Validating Clean Rooms in a Sandbox Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crc_sandbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crc_sandbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce4d2c9d6389930c0061ee556dd9ef9a228028f0b1a430db3a88cc931869cb18
description: To verify query results, test your clean room packages, configurations, and data mappings in a Developer or Developer Pro Data 360 sandbox. When the query run yields expected results, deploy the mapped templates from a sandbox org to a production org.
products:
  - Data 360
release: "264"
---
# Validating Clean Rooms in a Sandbox Org

To verify query results, test your clean room packages, configurations, and data mappings in a Developer or Developer Pro Data 360 sandbox. When the query run yields expected results, deploy the mapped templates from a sandbox org to a production org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> Edition sandboxes (Developer or Developer Pro Data 360 sandbox types)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Developer or Developer Pro sandbox is different from a Salesforce Developer Edition org. Create and distribute clean room packages from a Developer Edition org. Manage collaborations and accept invitations from an Enterprise Edition home org or its sandbox.</td></tr></tbody></table>

If you create a Data 360 sandbox after clean rooms are set up in production, the clean room packages and mapped templates are replicated in the sandbox. However, clean room collaborations aren’t replicated in the sandbox. 

To initiate your clean room configuration in the sandbox, deploy a clean room package.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note If you're installing a Clean Room package in a sandbox org, replacelogin.salesforce.com with test.salesforce.comin the package install link to avoid authentication failures.

If you’re collaborating with a known partner, allowlist their sandbox org ID. You can collaborate with allowlisted orgs without a clean room package. You can't initiate a collaboration to a production org from a sandbox and vice versa. Ensure both orgs are of the same type (both sandbox or both production) before setting up a collaboration. If you’re a provider, use two sandbox orgs to validate your clean room configuration.

#### See Also

- [_Salesforce Help_: Create a Data 360 Sandbox](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox_create.htm&language=en_US)
- [_Salesforce Help_: Deploy Data 360 Changes Across Orgs](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox_deploy.htm&language=en_US)