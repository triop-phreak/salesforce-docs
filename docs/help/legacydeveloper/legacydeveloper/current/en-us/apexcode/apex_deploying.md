---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 2368dd0b78b8a21ad29f15a3bf8cfa722dd445fe067a7772586a6a593194880d
title: Deploying Apex
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexcode/apex_deploying.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_deploying.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46049d402bca5305762646086b08b84aaf18c523bf6ece5842b46ea9aa0b409d
description: You can't develop Apex in your Salesforce production org. Your development work is done in a sandbox, in a scratch org, or in a Developer Edition org.
---
# Deploying Apex

You can't develop Apex in your Salesforce production org. Your development work is done in a sandbox, in a scratch org, or in a Developer Edition org.

## Compile On Deploy

Each org’s Apex code is automatically recompiled before completing a metadata deploy, package install, or package upgrade. Compile on deploy is enabled automatically for production orgs and full sandboxes to ensure that users don’t experience reduced performance immediately following a deployment. You can’t disable the compile on deploy option in production orgs.

For developer sandbox, developer pro sandbox, partial copy sandbox, developer, trial, and scratch orgs, this feature is disabled by default. To enable, select the **Perform Synchronous Compile on Deploy** option under Apex Settings in Setup. Deselect this option if you want to disable the feature in full sandboxes.

With the Compile on Deploy feature, deployments to the org invoke the Apex compiler and save the resulting bytecode as part of the deployment. For example, if you deploy a custom field, all the classes that use that custom field are recompiled. A minimal increase in deployment times can occur, but Apex doesn’t need to be recompiled to process subsequent requests. The slight increase in deployment time can, in fact, mitigate performance issues for currently active users or processes. Consider enabling this feature in sandboxes or scratch orgs shared by multiple users for functional testing or used by continuous integration processes.

1. [Deploy Apex Using Change Sets](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_deploying_changesets.htm)  
    Use change sets to deploy Apex classes and triggers between connected organizations, for example, from a sandbox org to your production org.
2. [Deploy Apex Using Salesforce Extensions for Visual Studio Code and Code Builder](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_deploying_ide.htm)  
    Salesforce Extensions for VS Code and Code Builder are powered by Salesforce CLI and the Salesforce APIs.
3. [Deploy Apex Using Metadata API](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_deploying_metadataAPI.htm)  
    Use Metadata API to deploy customization information, such as custom object definitions for your org.
4. [Deploy Apex Using Tooling API](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_deploying_toolingAPI.htm)  
    Use Tooling API to deploy Apex classes or Apex triggers. Because Tooling API allows you to change just one element within a complex type, it is easy to deploy using Tooling API.
5. [Deploy Apex Using DevOps Center](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_deploying_DevOps.htm)  
    Salesforce DevOps Center provides an improved experience around change and release management. Build a pipeline when you configure DevOps Center and use the pipeline to promote work items through the release lifecycle from development to production.