---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d397ac8ca91a6c5c78d6f1cf6e33de9b5e4e25a663d2d2cd00289537a50b174
title: Troubleshoot Data 360 Governance Mergeback Deployments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_troubleshoot_mergeback_deployments.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_troubleshoot_mergeback_deployments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c87c2e0654056d0b2100d5b6f04a956c4582b1b037c44efc1bf60469314b4db
description: When you migrate your data governance metadata, you can sometimes encounter deployment errors. Review the symptoms and solutions for common mergeback issues so that you can successfully complete your deployment across environments.
products:
  - Data 360
release: "264"
---
# Troubleshoot Data 360 Governance Mergeback Deployments

When you migrate your data governance metadata, you can sometimes encounter deployment errors. Review the symptoms and solutions for common mergeback issues so that you can successfully complete your deployment across environments.

 
| Issue | Recommended Fix |
| --- | --- |
| Deployment fails because a record-level security (RLS) policy with joins references a data model object (DMO) or data lake object (DLO) that doesn't exist in the target environment. | Deploy the referenced object first, or include it in the same or an earlier DevOps data kit deployment. |
| Deployment fails because a custom tag assignment is included in the deployment. | Remove the custom tag assignment from the source org, or redesign the policy to use standard tags only. |
| Deployment succeeds, but a policy doesn't appear in the target environment. | Verify that the policy was associated with an object included in the DevOps data kit. Policies aren't deployed independently. |
| Permission error during deployment. | Verify that the deploying user has the Data Cloud Architect permission set in the target environment. |