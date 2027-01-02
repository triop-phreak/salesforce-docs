---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db6fd4c4067e319abd7e59bfdb9b3e640b0f8fba0c2c050cf6d406b7759da6b5
title: Deploy S3 Connector Metadata with Salesforce CLI
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/references/s3/c360-a-deploy-s3-connector-metadata-using-salesforce-cli.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-s3-ref/c360-a-deploy-s3-connector-metadata-using-salesforce-cli.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: deb319cb20fe7482d9a043782de12a8b29f2bec18921567d44d0b11e94094c19
products:
  - Data 360
---
# Deploy S3 Connector Metadata with Salesforce CLI

Use Salesforce CLI to deploy the metadata package.

Complete the prerequisite of [Creating the S3 Connectors Package for Deployment](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-s3-ref/c360-a-rotate-s3-credentials.md)

1.  Use this command to deploy the S3 connector package.

    **note:** When deploying to a production instance of Salesforce the testing level must be declared by adding [--test-level](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_project_commands_unified.htm#cli_reference_project_deploy_start_unified). In most cases, the test level is `RunLocalTests`. This option runs the fewest tests.

    ```nolang
    sf project deploy start --verbose --single-package --target-org <Username from Login> --wait 1 --metadata-dir s3Connectors.zip
    ```

    ```nolang
    Deploying <version specified in manifest> metadata to <org> using the v59.0 SOAP API.
    Deploy ID: 0Af8D00000r5EhGSAU
    Status: Succeeded | ████████████████████████████████████████ | 3/3 Components (Errors:0) | 0/0 Tests (Errors:0)

    Deployed Source
    =================================================================================================================================
    | State    Name                                Type            Path
    | ───────  ─────────────────────────────────   ──────────────  ───────────────────────────────────────────────────────────────────
    |          package.xml
    | Created  Contact_Contact_Point_Addr_DTX_01   DataConnectorS3 s3DataConnectors/Contact_Contact_Point_Addr_DTX_01.s3DataConnector
    | Created  Contact_Contact_Point_Email_DTX_01  DataConnectorS3 s3DataConnectors/Contact_Contact_Point_Email_DTX_01.s3DataConnector
    | Created  Contact_Contact_Point_Phone_DTX_01  DataConnectorS3 s3DataConnectors/Contact_Contact_Point_Phone_DTX_01.s3DataConnector
    ```

Proceed to [Verify the Metadata Deployment](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-s3-ref/c360-a-rotate-s3-credentials.md).
