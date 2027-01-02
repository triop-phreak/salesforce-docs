---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1967d6c81f93cd9caa64d923a61da89c0765b67dd1e0f344d52e615b5e5162b9
title: Prompt Run Failures
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/hosted-mcp-servers/hosted-mcp-servers/guides/troubleshooting/execution-issues.md
canonical_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/execution-issues.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0aa365cd1b90c5c1cbed0663532c29a108b14851cfaa09db6efedb14e0495dd6
products:
  - Salesforce Platform
---
# Prompt Run Failures

If you're having problems with server actions failing:

## Step 1: Check Salesforce permissions

Make sure that you have the required permissions for the operation you’re trying to run. For example, running prompt templates requires specific permissions.

## Step 2: Confirm feature activation

Make sure the feature that the tool or prompt is trying to access is enabled in your Salesforce org.

## Step 3: Verify the data exists and is accessible

If the operation reads or updates records, confirm that the target data exists and your user can access it.

## Step 4: Validate parameters

Review server documentation and confirm that your parameters are correct and complete.
