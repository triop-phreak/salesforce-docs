---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 378743241f1bc64f7949ce05f41e22f36ea019deddb940eddccbf846db2ef25f
title: View Promotion Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_promotion_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_promotion_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 146c07c9afa19a7c55cb2b430e90c32abbe29d75033c525edad3b351888da4d1
description: When promotion completes, you see a success banner or a failure banner where you can see details of the error. You have several options to validate the promotion or dig into errors.
products:
  - Salesforce Platform
release: "264"
---
# View Promotion Status

When promotion completes, you see a success banner or a failure banner where you can see details of the error. You have several options to validate the promotion or dig into errors.

From the pipeline stage dropdown menu (1):

- Open Environment — opens the environment so you can validate changes.
- View Branch in Source Control – opens the branch in source control so you can view the files in this branch.
- View Last Commit in Source Control – opens a list of commits (individual changes to a set of files) in source control. Here, you can see what’s changed between two branches.

From the Work Item:

- View Change Request from the work item dropdown menu (2) – opens the pull request in source control so you can view the changes and troubleshoot any merge conflicts.
- View details (3) – opens the Activity History tab for a failed promotion, where you can view more information.

From the Activity History tab:

- View the promotion details including work items that were part of the promotion.
- View whether the promotion succeeded or failed, failure details, and the date and time of completion.

![Pipeline Stages tab, where you have several methods to view changes associated with work items: pipeline stage menu, work item menu, and View Details (if the promotion failed).](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/pipeline-promotion-status.png)

#### See Also

- [Troubleshoot a Stalled Promotion](https://help.salesforce.com/s/articleView?id=platform.devops_center_promotion_stalled.htm&release=264.0.0&type=5 "A promotion can stall while Lifecycle Center deploys changes to the target environment or merges changes into the target stage branch. Check the deployment and change request to determine where the promotion stalled, and then follow the appropriate recovery procedure.")
- [View Pipeline Events in Activity History](https://help.salesforce.com/s/articleView?id=platform.devops_center_pipeline_activity_history.htm&release=264.0.0&type=5 "DevOps Center provides a comprehensive history of all key pipeline events, including promotions, synchronizations, and errors (failures). You can use these events and their associated details for auditing, troubleshooting, and general visibility purposes.")