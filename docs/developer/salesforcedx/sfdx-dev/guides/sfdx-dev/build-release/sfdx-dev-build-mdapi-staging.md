---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0bbac60634e7a3ecf04aeb34be20d75da7638e39e4de01335133537f408904c
title: Test the Release Artifact in a Staging Environment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/build-release/sfdx-dev-build-mdapi-staging.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-build-mdapi-staging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f03222c8d15f2b297efa37e7f18a91b2150c47e0c7bb08e58d384f16c7abea0a
products:
  - Salesforce Platform
---

# Test the Release Artifact in a Staging Environment

Stage the changes and run regression tests in a Full sandbox.

After you have made all your changes based on the integration testing, the next step is to stage the changes in a Full sandbox. The process of deploying changes to the Full sandbox is similar to the process you used to deploy changes to your Developer Pro sandbox. This phase includes regression testing and mimics how you release the changes to production.

These steps provide the high-level work flow.

1.  Authorize the Full sandbox.

2.  (Optional) If you made any changes based on your testing in the Developer Pro sandbox, create a release artifact (.zip). If not, use the existing release artifact.

3.  To validate the deployment without saving the components in the target org, run all local (regression) tests. A validation enables you to verify the results of tests that would be executed during a deployment, but doesn’t commit any changes.

    ```nolang
    sf project deploy validate --manifest manifest/package.xml --target-org full-sandbox --test-level RunLocalTests
    ```

4.  Test the actual production deployment steps in the staging sandbox. Set up the same quick deploy that you plan to execute against the production org.

    ```nolang
    sf project deploy validate --manifest manifest/package.xml --target-org full-sandbox --test-level RunSpecifiedTests
    ```

    This command returns a job ID that you reference in the quick deploy.

5.  Next, test the quick deploy using the job ID returned in the previous step.

    ```nolang
    sf project deploy quick --target-org full-sandbox --job-id jobID
    ```

After you validate a deployment, you have 10 days to perform the quick deployment to production.
