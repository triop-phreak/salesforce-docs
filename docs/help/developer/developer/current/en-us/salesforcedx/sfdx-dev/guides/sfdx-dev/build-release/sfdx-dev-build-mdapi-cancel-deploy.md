---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58c72b2b403e2d4130aff6fd65e4c06a0a88658ab3fbf4a336d8722b3b600748
title: Cancel a Metadata Deployment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/build-release/sfdx-dev-build-mdapi-cancel-deploy.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-build-mdapi-cancel-deploy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed834b75933ed989c81ecbd7c7a2d0408e099180d6f7e78cd13fef22c447ddc4
products:
  - Salesforce Platform
---

# Cancel a Metadata Deployment

You can cancel a metadata deployment from Salesforce CLI and specify a wait time for the command to complete.

To cancel your most recent deployment, run `project deploy cancel --use-most-recent`. You can cancel earlier deployments by using the `--job-id <JOBID>` flag to specify the deployment that you want to cancel.

```nolang
sf project deploy cancel --job-id <jobid>
```

The default wait time for the cancel command to complete and display its results in the terminal window is 33 minutes. If the command isn’t completed by the end of the wait period, the CLI returns control of the terminal window to you. You can adjust the wait time as needed by specifying the number of minutes in the `--wait` flag, as shown in the following example:

```nolang
sf project deploy cancel --wait 20 --use-most-recent
```

Curious about the status of a canceled deployment? Run a deployment report.

```nolang
sf project deploy report --use-most-recent
```
