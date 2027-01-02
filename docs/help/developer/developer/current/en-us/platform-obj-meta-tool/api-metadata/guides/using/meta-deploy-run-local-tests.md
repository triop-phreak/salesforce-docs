---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f11178178e5b647be06c1a69aa6a17d1976afe4f64fd0b4f7c3f2a3c5e017989
title: Run the Same Tests in Sandbox and Production Deployments
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/using/meta-deploy-run-local-tests.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-deploy-run-local-tests.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5337c3ebeef80d13b762466bdb260d5af6acb926f27dd174a7f3527ac52f2e2
products:
  - Salesforce Platform
---

# Run the Same Tests in Sandbox and Production Deployments

Starting in API version 34.0, you can choose which tests to run in your development environment, such as only local tests, to match the tests run in production. In earlier versions, if you enabled tests in your sandbox deployment, you couldn’t exclude managed package tests.

By default, no tests are run in a deployment to a non-production organization, such as a sandbox or a Developer Edition organization. To specify tests to run in your development environment, set a [`testLevel` deployment option](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.html#deploy). For example, to run local tests in a deployment and to exclude managed package tests, set `testLevel` on the `DeployOptions` object to `TestLevel.RunLocalTests`. Next, pass this object as an argument to the `deploy()` call as follows.



```java
// Create the DeployOptions object.
DeployOptions deployOptions = new DeployOptions();

// Set the appropriate test level.
deployOptions.setTestLevel(TestLevel.RunLocalTests);

// Call deploy() by passing the deployment options object as an argument.
AsyncResult asyncResult = metadatabinding.deploy(zipBytes,deployOptions);
```

**note:** The `RunLocalTests` test level is enforced regardless of the contents of the deployment package. In contrast, tests are executed by default in production only if your deployment package contains Apex classes or triggers. You can use `RunLocalTests` for sandbox and production deployments.
