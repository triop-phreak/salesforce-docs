---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5acd4410bf5eca26b08379edec716c0838685c0fe2ae42f73eb015deb11c6846
title: Build and Test the Release Artifact
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/build-release/sfdx-dev-build-release-artifact.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-build-release-artifact.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38372f552d19ca5a0b76c29b718e0b30ce679dfb704c038b48d4fbcaf6efe7c2
products:
  - Salesforce Platform
---

# Build and Test the Release Artifact

After your team has finished its development tasks, transition to the build release phase to integrate your changes in a Developer Pro sandbox. Then build the release artifact.

Here are the high-level steps in the work flow to create the release artifact.

1.  Pull the changes from the repo so your local project contains all the changes your team has made.

2.  Authorize the Developer Pro sandbox.

3.  Run the deploy command that mimics what you’ll deploy to production, for example:

    ```nolang
    sf project source deploy --manifest manifest/package.xml --target-org dev-pro-sandbox \
    --test-level RunSpecifiedTests --tests TestMyCode
    ```

4.  Open the sandbox.

5.  Perform testing.

6.  If the testing passes, continue to the test release phase where you deploy the release artifact to the partial sandbox. Then perform user-acceptance testing.

After the testing passes, move to the release phase and perform regression tests in the Full sandbox.
