---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6c6f63793dd6dc8d84cd6d3c010aa3d5463222ebfe0b19aa5791be2f495a860
title: Code Extension Salesforce CLI Command Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-code-ext/guides/cli-reference/data-code-extension-commands.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-code-ext-cli-reference/guide/data-code-extension-commands.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01f23bc173ffc7888f1cdcf2a61b1738ccd235d6a7c2ebb42aac4e2ba42ccdea
products:
  - Data 360
---
# Code Extension Salesforce CLI Command Reference

Use these Salesforce CLI commands to work with code extension scripts.

## Available Commands

- [`data-code-extension script init`](https://developer.salesforce.com/docs/data/data-cloud-code-ext-cli-reference/guide/data-code-extension-script-init.md): Initialize a new code extension script package with the default project structure and configuration files.
- [`data-code-extension script run`](https://developer.salesforce.com/docs/data/data-cloud-code-ext-cli-reference/guide/data-code-extension-script-run.md): Run your script locally by using the specified entrypoint and test configuration.
- [`data-code-extension script scan`](https://developer.salesforce.com/docs/data/data-cloud-code-ext-cli-reference/guide/data-code-extension-script-scan.md): Validate and refresh script package metadata (for example, `config.json` and dependencies) before packaging or deployment.
- [`data-code-extension script zip`](https://developer.salesforce.com/docs/data/data-cloud-code-ext-cli-reference/guide/data-code-extension-script-zip.md): Create a deployment-ready `.zip` archive from your script package directory.
- [`data-code-extension script deploy`](https://developer.salesforce.com/docs/data/data-cloud-code-ext-cli-reference/guide/data-code-extension-script-deploy.md): Upload and deploy the packaged script to a target Data 360 org.
