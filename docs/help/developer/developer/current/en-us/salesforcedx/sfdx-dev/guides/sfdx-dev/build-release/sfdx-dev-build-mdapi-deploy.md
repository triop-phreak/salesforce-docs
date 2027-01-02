---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 822b793161941b0ef0ad15b6b64b8338035ce6c89c7fe8f88effe3095e12eb27
title: Develop and Test Changes Locally
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/build-release/sfdx-dev-build-mdapi-deploy.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-build-mdapi-deploy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d04c9f5fac4937285e2e332ff65f80d470fcfe530c41e008043e8f21012ff1a
products:
  - Salesforce Platform
---

# Develop and Test Changes Locally

Develop changes in source format, deploying to and retrieving from your Developer sandbox.

These steps provide the high-level work flow.

1.  Create a DX project.

    A DX project has a specific structure and configuration files that Salesforce DX tooling requires. See [Create a Salesforce DX Project](https://developer.salesforce.com/docs/platform/sfdx-dev/workspace-setup/sfdx-dev-ws-create-new.md).

2.  Create a source control repository or use an existing one.

    If you’re using an existing repo, be sure it has the required DX configuration files. See [Salesforce DX Project Structure and Source Format](https://developer.salesforce.com/docs/platform/sfdx-dev/scratch-orgs/sfdx-dev-source-file-format.md).

3.  Authorize the Developer sandbox.

    See [Authorize an Org Using a Browser](https://developer.salesforce.com/docs/platform/sfdx-dev/auth/sfdx-dev-auth-web-flow.md).

4.  Perform development tasks in your developer sandbox.

5.  Retrieve the changes from the developer sandbox.

    If your sandbox is source tracked, changes are automatically identified. To retrieve just the changed metadata:

    ```nolang
    sf project retrieve start
    ```

    If your sandbox isn’t source tracked, or want to retrieve metadata that hasn’t changed, or you want to retrieve many changes, you can use a manifest (package.xml).

    ```nolang
    sf project retrieve start --manifest path/to/package.xml
    ```

    Run `sf project retrieve start --help` for all command options with examples.

6.  Commit the changes to the source control repository.

Next: Deploy all changes the team has made to the first testing environment to test those changes. See Salesforce CLI Reference: [project deploy Commands](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_project.html).
