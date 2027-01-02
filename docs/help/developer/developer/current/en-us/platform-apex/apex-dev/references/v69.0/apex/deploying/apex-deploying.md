---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d06ecf76d4adc9e17bfed7418c4418e014e84471c31d9b3885f346afefb1341d
title: Deploying Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/deploying/apex-deploying.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-deploying.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d6fef920a0fa0f3e4972064de915dbbb3339e0ab933fa6abea472cde3049693
products:
  - Salesforce Platform
---

# Deploying Apex

You can't develop Apex in your Salesforce production org. Your development work is done in a sandbox, in a scratch org, or in a Developer Edition org.

## Compile On Deploy

Each org’s Apex code is automatically recompiled before completing a metadata deploy, package install, or package upgrade. Compile on deploy is enabled automatically for production orgs and full sandboxes to ensure that users don’t experience reduced performance immediately following a deployment. You can’t disable the compile on deploy option in production orgs.

For developer sandbox, developer pro sandbox, partial copy sandbox, developer, trial, and scratch orgs, this feature is disabled by default. To enable, select the **Perform Synchronous Compile on Deploy** option under Apex Settings in Setup. Deselect this option if you want to disable the feature in full sandboxes.

With the Compile on Deploy feature, deployments to the org invoke the Apex compiler and save the resulting bytecode as part of the deployment. For example, if you deploy a custom field, all the classes that use that custom field are recompiled. A minimal increase in deployment times can occur, but Apex doesn’t need to be recompiled to process subsequent requests. The slight increase in deployment time can, in fact, mitigate performance issues for currently active users or processes. Consider enabling this feature in sandboxes or scratch orgs shared by multiple users for functional testing or used by continuous integration processes.

To find Apex classes and triggers that are invalid without recompiling the entire org, use the `apexCompileResults` Tooling API resource in API version 68.0 and later. See [Retrieve Compilation Results for Invalid Apex with the apexCompileResults Resource](https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-resources-recompile-invalid-apex.html).

## Deployment Test Levels

When you deploy Apex, you can set a deployment test level to control which tests run during the deployment. The available test levels are:

- `NoTestRun`: Runs no tests. This level applies only to deployments to development environments, such as sandbox, Developer Edition, or trial orgs.
- `RunSpecifiedTests`: Runs only the tests that you specify.
- `RunRelevantTests`: Runs only the tests that are relevant to the deployment payload. To control which tests run, use the [`@IsTest(critical=true)` and `@IsTest(testFor='...')` annotations](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-annotation-istest.md).
- `RunLocalTests`: Runs all tests in your org except tests from installed managed and unlocked packages.
- `RunAllTestsInOrg`: Runs all tests in your org, including tests from managed packages.

For details about each test level, see the [`testLevel`](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.html#testlevel) field definition for the `deploy()` Metadata API file-based API call. For more about `RunRelevantTests`, see [_Metadata API Developer Guide_: Run Relevant Apex Tests in a Deployment](https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-deploy-run-relevant-tests.html).

### Apex Code Size and Recompilation Time

The more Apex code characters that your org has, the longer recompilation takes after a metadata deployment. Code size also affects how long your org takes to recover after you change a setup object or field. After such a change, the org must recompile the affected Apex code and fully warm the Apex code cache again. If you make these changes during peak business hours, requests can respond slowly. In extreme cases of high concurrent usage, you can also reach the concurrent Apex limit. For more information about reducing technical debt related to the Apex code limit, see [Optimizing and Increasing the Apex Code Character Limit](https://help.salesforce.com/s/articleView?id=000382172&type=1).

This section includes these topics.

- [Deploy Apex Using Change Sets](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-deploying-changesets.md)


    Use change sets to deploy Apex classes and triggers between connected organizations, for example, from a sandbox org to your production org.

- [Deploy Apex Using Salesforce Extensions for Visual Studio Code and Code Builder](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-deploying-ide.md)


    Salesforce Extensions for VS Code and Code Builder are powered by Salesforce CLI and the Salesforce APIs.

- [Deploy Apex Using Metadata API](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-deploying-metadataapi.md)


    Use Metadata API to deploy customization information, such as custom object definitions for your org.

- [Deploy Apex Using Tooling API](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-deploying-toolingapi.md)


    Use Tooling API to deploy Apex classes or Apex triggers. Because Tooling API allows you to change just one element within a complex type, it is easy to deploy using Tooling API.

- [Deploy Apex Using DevOps Center](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-deploying-devops.md)


    Salesforce DevOps Center provides an improved experience around change and release management. Build a pipeline when you configure DevOps Center and use the pipeline to promote work items through the release lifecycle from development to production.
