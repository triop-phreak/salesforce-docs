---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20c85d76350c84b46243a0b4d4ecae6227913e5318cd8e29e162432e0df61f64
title: Streamline CMDB Setup with Explicit Tenant Provisioning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_it_srvcs_cmdb_provisioning.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_srvcs_cmdb_provisioning.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39414df0b99b89d063b0486ddb1d065c41beb4dc006919d8b3880b2a319b3059
description: Provision CMDB and Service Graph to create the required CMDB environment and prepare your org for configuration. Provisioning creates a dedicated CMDB tenant and enables the required licenses and services. Complete provisioning before configuring CMDB in Salesforce Go. Monitor provisioning status and retry if a previous attempt failed.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Streamline CMDB Setup with Explicit Tenant Provisioning

Provision CMDB and Service Graph to create the required CMDB environment and prepare your org for configuration. Provisioning creates a dedicated CMDB tenant and enables the required licenses and services. Complete provisioning before configuring CMDB in Salesforce Go. Monitor provisioning status and retry if a previous attempt failed.

**Where:** Where: This change applies to Lightning Experience in Unlimited, Enterprise, and Performance Editions with Agentforce IT Service where Salesforce CMDB and Service Graph is enabled.

**Who:** To provision CMDB and Service Graph, users must have the View Setup and Configuration permission.

**Why:** CMDB requires a dedicated tenant and supporting services before configuration begins. The new Provisioning Settings page provides clear visibility into provisioning status, displays job stages, and allows admins to rerun provisioning if it fails. You can make sure that CMDB is fully prepared before setup continues in Salesforce Go.

**How:** From Setup, enter CMDB in the Quick Find box and select **CMDB and Service Graph** under Feature Settings. Review the Provisioning Status section. If the status shows Not Provisioned or Failed, click **Provision CMDB**. Provisioning runs in the background and progresses through different stages. When the status shows Provisioned, you can click **Configure CMDB using Salesforce Go** to complete setup.