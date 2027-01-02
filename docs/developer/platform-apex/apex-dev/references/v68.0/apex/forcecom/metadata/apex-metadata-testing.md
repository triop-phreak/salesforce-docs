---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e105c87761c87016318234bffc9f8bcbf2ecb7109e584be3cc0c2bf09a2e0d4
title: Testing Metadata Deployments
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/forcecom/metadata/apex-metadata-testing.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-metadata-testing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20c0a6f67a6251b8777f350c8011f7087e5cb0e30002f032052ffb80a0f47ca1
products:
  - Salesforce Platform
---

# Testing Metadata Deployments

Apex code that accesses metadata must be properly tested.

To provide Apex test coverage for metadata deployments, write tests that verify both the set up of the deployment request and handling of the deployment results.

Tests for deployment request code verify the metadata components and component values that get created and assert that the `DeployContainer` contains exactly what needs to be deployed.

Tests for deployment result code verify that your `DeployCallback` handles expected and unexpected results. Your `DeployCallback` is normally called by Salesforce as part of the asynchronous deployment process. Therefore, to test your callback outside of the deployment process, create tests that use your callback class directly. You also must create test `DeployResults` and `DeployCallbackContext` instances to test your `DeployCallback.handleResults()` method.

When creating a test instance of `DeployCallbackContext`, subclass `DeployCallbackContext` and provide your own implementation of `getCallbackJobId()`.



```apex
// DeployCallbackContext subclass for testing that returns myJobId
public with sharing class TestingDeployCallbackContext extends Metadata.DeployCallbackContext {
  private Id myJobId = '000000000000000000'; // replace value with a job ID that you can use for testing
  public override Id getCallbackJobId() {
    return myJobId;
  }
}

```
