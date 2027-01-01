---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 119ae4fa194dc7a5ff619acc6dfb146a15e71cede0119ef6237ca667d53ea94c
title: Restore Environments in Dynamics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_microsoft_restore_environments.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_microsoft_restore_environments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 697681a68b8c5886a437b467d8da9cbb8269f5de251f52a43cc72215d1544228
description: Restore environment data to the same environment for repairing data corruption or loss within an environment. You can also restore to different environments for testing or compliance purposes, such as validating production data in a sub-production instance before moving it back to production.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Restore Environments in Dynamics

Restore environment data to the same environment for repairing data corruption or loss within an environment. You can also restore to different environments for testing or compliance purposes, such as validating production data in a sub-production instance before moving it back to production.

## Restoring to the Same Environment

Restoring to the same environment enables restoring of single or multiple tables from an instance to the same instance. This feature is designed for the following use cases:

- Repairing data corruption or loss within an environment to restore any lost records and attachments.

## Restoring Across Different Environments

Restoring to a different environment enables restoring of single or multiple tables from one source instance to a different target instance. This feature is designed for the following use cases:

- Restoring production data into a sub-production instance to thoroughly validate and test the data before restoring or moving the data into a production instance. Restoring directly to production can pose significant challenges due to disabling existing business rules, workflows, and configurations. Restoring to a different sub-prod environment is a flexible and low-risk alternative.
- Restoring historical or archived production data into a sub-production instance to meet compliance regulations or audits. Recover for ServiceNow helps save money by storing regulated data with Own instead of paying for and storing it in a ServiceNow instance. Whenever you need the data to meet legal requirements, restoring it to a sub-production instance instead of production helps you meet legal requirements and minimize disruption to your business.

Restoring to a different environment has the following limitations:

- Restoring to a different environment is only available for data loss.
- Instead of comparing two distinct backups from the source and destination, restore compares two backups from the source instance.
- The table metadata must match between the source and destination tables for a restore to be successful. If not, restore completes with errors. For this reason, it is important to routinely perform production to sub-production clones.