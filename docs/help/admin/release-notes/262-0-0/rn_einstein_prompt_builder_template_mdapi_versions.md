---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eab3159206978c152fff01e3b980eccf13c7ba0ddd6d3baf7df3f5f3bcdf4f77
title: Deploy and Version Control Prompt Templates with the Metadata API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_einstein_prompt_builder_template_mdapi_versions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_prompt_builder_template_mdapi_versions.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17ddb5addc44d4dfc7b53c4bc514c5e4b3ff13c8d8b7f3595484ecf679e895f2
description: Prompt Builder templates are now fully supported in the Salesforce Metadata API (MDAPI), enabling deployment automation, version control, and CI/CD integration. Use Salesforce CLI, SFDX, or third-party deployment tools to retrieve, deploy, and track changes to prompt templates alongside your other metadata.
products:
  - Cross Cloud
release: "262"
---
# Deploy and Version Control Prompt Templates with the Metadata API

Prompt Builder templates are now fully supported in the Salesforce Metadata API (MDAPI), enabling deployment automation, version control, and CI/CD integration. Use Salesforce CLI, SFDX, or third-party deployment tools to retrieve, deploy, and track changes to prompt templates alongside your other metadata.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with the Foundations and the Agentforce for Sales or Service add-on, or included in Agentforce 1 Editions. Generative AI is available in Lightning Experience.

**When:** This feature is available starting the week of June 8, 2026.

**Why:** Treating prompt templates as metadata enables version control, automated deployment, environment promotion, and rollback capabilities. Teams can now manage prompts through the same CI/CD pipelines used for other Salesforce metadata.

**How:** To retrieve or deploy prompt templates, use the Salesforce CLI project retrieve start and project deploy start commands with the `genAiPromptTemplate` metadata type. You can also deploy specific templates by including the `genAiPromptTemplate` type and template names in your `package.xml` manifest file.

#### See Also

- [_Metadata API Developer Guide_: GenAiPromptTemplate](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_genAiPromptTemplate.htm)
- [_Salesforce CLI Command Reference_: sf project deploy start](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_project_commands_unified.htm#cli_reference_project_deploy_start)