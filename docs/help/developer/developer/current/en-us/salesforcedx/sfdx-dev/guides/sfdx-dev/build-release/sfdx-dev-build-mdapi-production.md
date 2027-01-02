---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cac339dbf72f6eb10fa2db1d28e6639a712e0f3d2979daecb56ff59e1966349b
title: Release Your App to Production
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/build-release/sfdx-dev-build-mdapi-production.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-build-mdapi-production.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86b9ee05e10b8abdcf78deb955a198f44d9b89effde4f792d0f525a0d6d468cc
products:
  - Salesforce Platform
---

# Release Your App to Production

Now that all your tests have passed in the Full sandbox, you’re ready to deploy to production.

1.  In your deployment run list, complete any pre-deployment tasks.

2.  Authorize your production org.

3.  Set up the quick deploy by validating the deployment.

    ```nolang
    sf project deploy validate --source-dir force-app --target-org prod-org --test-level RunLocalTests
    ```

    This command returns a job ID that you reference in the quick deploy.

4.  After the tests are run, verify that all the Apex tests have passed. Be sure that the tests cover at least 75% of the code being deployed.

5.  Run the quick deploy:

    ```nolang
    sf project deploy quick --target-org prod-org --job-id jobID
    ```

6.  Open the production org, then perform any post-deployment tasks listed in the deployment run list.
