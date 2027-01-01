---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c64d001a427791c0291a4ea9f5e47703a55c3c4de8dffcd43540b38dc5397b94
title: Expression Set Migration By Using Salesforce CLI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/migrate_expression_with_sfcli.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.migrate_expression_with_sfcli.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d57ac7382885c2bdd9018feccbedbee0cdfab1579fef45af79da46e5c075fb16
description: Use Salesforce CLI (SF CLI) to migrate the Business Rules Engine components - such as expression sets, decision matrices, decision tables, and their dependencies - from one org to another.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Expression Set Migration By Using Salesforce CLI

Use Salesforce CLI (SF CLI) to migrate the Business Rules Engine components - such as expression sets, decision matrices, decision tables, and their dependencies - from one org to another.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)

Note Although SF CLI supports migrating complete expression sets and decision matrices, it doesn’t support migrating individual versions. To deploy a single expression set version, first retrieve it via a package.xml manifest file, and then deploy it using another tool apart from SF CLI. See [Sample package.xml Manifest Files](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/manifest_samples.htm).

Let's consider an insurance business rule implemented in an expression set with the API name, `InsuranceES1`. This expression set calls a decision table (`InsuranceDT1`), and a decision matrix (`InsuranceDM1`) to handle parts of the business logic. After you test the components in a scratch org, they’re ready to be migrated to the production org or the target org.

Here are sample commands to query the object tables for the component API names from a scratch org named ScratchOrgQ1.

`sf data query --query "SELECT DeveloperName FROM ExpressionSetDefinition where MasterLabel = 'Expression Set for Insurance'"  --target-org ScratchOrgQ1`

`sf data query --query "SELECT DeveloperName FROM DecisionMatrixDefinition where MasterLabel = 'Decision Matrix for Insurance'"  --target-org ScratchOrgQ1`

`sf data query --query "SELECT DeveloperName FROM DecisionTable where SetupName = 'Decision Table for Insurance'"  --target-org ScratchOrgQ1`

Ensure that you’ve installed and configured your SF CLI and connected to your orgs as described in the [Salesforce DX Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_intro.htm). To migrate the components, first retrieve them from the scratch org and then deploy them to the target org.

## Retrieve Components from Scratch Org

To retrieve the metadata of the decision table, decision matrix, and expression set from the scratch org, run these commands:

`sf project retrieve start --metadata ExpressionSetDefinition:<Expression Set Entity API Name> --target-org <Scratch Org Name>`

`sf project retrieve start --metadata DecisionMatrixDefinition:<Decision Matrix Entity API Name> --target-org <Scratch Org Name>`

`sf project retrieve start --metadata DecisionTableDefinition:<Decision Table Entity API Name> --target-org <Scratch Org Name>`

For the latest version of the SF CLI commands listed here, see [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_project_commands_unified.htm#cli_reference_project_retrieve_start_unified).

Here are the commands to retrieve the components for the insurance business rule example from the scratch org we considered:

`sf project retrieve start --metadata ExpressionSetDefinition:InsuranceES1 --target-org ScratchOrgQ1`

`sf project retrieve start --metadata DecisionMatrixDefinition:InsuranceDM1 --target-org ScratchOrgQ1`

`sf project retrieve start --metadata DecisionTableDefinition:InsuranceDT1 --target-org ScratchOrgQ1`

Folders InsuranceES1, InsuranceDM1, and InsuranceDT1 that contain the metadata.xml of the expression set, decision matrix and decision table respectively are created under the force-app/main/default path.

## Deploy Components to Target Org

Deploy the dependent elements independently before you deploy the expression set version itself. Run these commands to deploy the metadata of the decision matrix and decision table to the target org.

`sf project deploy start --metadata DecisionTableDefinition:<Decision Table API Name> --target-org <Target Org Name>`

`sf project deploy start --metadata DecisionMatrixDefinition:<Decision Matrix API Name> --target-org <Target Org Name>`

To deploy the expression set, run this command:

`sf project deploy start --metadata ExpressionSetDefinition:<Expression Set API Name> --target-org <Target Org Name>`

Here are the commands to deploy the components for the example we considered to a target org named TargetOrgQ1:

`sf project deploy start --metadata DecisionTableDefinition:InsuranceDT1 --target-org TargetOrgQ1`

`sf project deploy start --metadata DecisionMatrixDefinition:InsuranceDM1 --target-org TargetOrgQ1`

`sf project deploy start --metadata ExpressionSetDefinition:InsuranceES1 --target-org TargetOrgQ1`

After you run this command, you receive a response with the details of the deployment. Now the decision matrix, decision table, and expression set are deployed to the target org.

Migrating a decision matrix or decision table deploys the metadata of the component and not the data. Import the data into the component after the migration is complete and then activate the component.

- After you migrate a decision matrix without row data, open the decision matrix version in the target org, and then upload the row data by using the Upload CSV File option.
- After you migrate the decision table without row data, refresh the decision table with the latest data in the object that it refers to.

For more information on various migration scenarios and how to handle them, see [Considerations for Migrating Expression Sets](https://help.salesforce.com/s/articleView?id=ind.considerations_for_migrating_expression_sets.htm&type=5&language=en_US).