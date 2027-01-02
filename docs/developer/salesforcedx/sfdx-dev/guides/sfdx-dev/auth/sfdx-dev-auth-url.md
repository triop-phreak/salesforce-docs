---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c5de13169f778f157c3bf6eb55d7728d4d069eedc0db211988a1bc220c4f584
title: Authorize an Org Using Its SFDX Authorization URL
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/auth/sfdx-dev-auth-url.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-auth-url.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d41eb170a0a60e07c4b8affc6db91f5961691d891743d49c29ed238138554df
products:
  - Salesforce Platform
---

# Authorize an Org Using Its SFDX Authorization URL

Use an org's Salesforce DX (SFDX) authorization URL to authorize an org in continuous integration (CI) environments, which are fully automated and don’t support the human interactivity of logging into a browser.

1.  Open a terminal (macOS and Linux) or command prompt (Windows) on the computer where you’ve already authorized the org using a Web browser.

2.  Get your org’s SFDX authorization URL and store it in a file by running this command.

    ```nolang
    sf org auth show-sfdx-auth-url --target-org my-org --json > authFile.json
    ```

    The JSON output includes a key called `sfdxAuthUrl`, whose value is the org’s SFDX authorization URL.

3.  In your CI environment, authorize the org by referencing the `authFile.json` file with this command.

    ```nolang
    sf org login sfdx-url --sfdx-url-file authFile.json
    ```

For more information and examples, see the reference about the `org login sfdx-url` command in the [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_login_sfdx-url.html).
