---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d28793c47028e1ad16ea019197f7edd1e2d9b73aef91a3d4ecb9514e4724891
title: Deploy Service Processes and Dependencies Across Orgs More Securely
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_deploy_service_processes_and_dependencies_between_orgs_more_securely.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_deploy_service_processes_and_dependencies_between_orgs_more_securely.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3722569767557b113463d0413d3107be0a58d1b8669ce3c7f07887f7da25af6a
description: Eliminate the complexity of migrating service process data and metadata. Use Salesforce CLI to handle record ID transformation and dependency loading. Instead of manually exporting records and remapping IDs, bundle a process and its supporting flows into a .zip file for instant deployment. This automation maintains the integrity of your tests by making sure that the exact configuration from your sandbox reaches the target orgs.
products:
  - Cross Cloud
release: "262"
---
# Deploy Service Processes and Dependencies Across Orgs More Securely

Eliminate the complexity of migrating service process data and metadata. Use Salesforce CLI to handle record ID transformation and dependency loading. Instead of manually exporting records and remapping IDs, bundle a process and its supporting flows into a .zip file for instant deployment. This automation maintains the integrity of your tests by making sure that the exact configuration from your sandbox reaches the target orgs.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Unified Catalog and Salesforce CLI.

**Who:** To deploy service processes across orgs using Salesforce CLI, you must have the System Administrator profile and the Unified Catalog Admin permission set.

**How:** Use these commands in Salesforce CLI:

- To view available Unified Catalog service processes in an org, use the `sf service-process list` command.
- To download a service process and its dependent metadata—such as intake flows and fulfillment flows—use the `sf service-process retrieve` command with the `--service-process-id` and `--target-org` flags.
- To migrate the retrieved artifacts to a new org, use the `sf service-process deploy` command and set the `--input-zip` flag as your retrieved zipped package path.