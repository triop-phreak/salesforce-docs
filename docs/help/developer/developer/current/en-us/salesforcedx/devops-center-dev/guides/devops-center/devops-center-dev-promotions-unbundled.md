---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 681917091a374ff9ec6d6e4ea5e5ae21f1e176817a0c9b83725ba2e55911104b
title: "Unbundled Promotions: A Deeper Look"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/devops-center-dev/guides/devops-center/devops-center-dev-promotions-unbundled.md
canonical_url: https://developer.salesforce.com/docs/platform/devops-center-dev/guide/devops-center-dev-promotions-unbundled.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9051f90f23bd4e4651bd0a69d45f1c259758c573c0d9fcd13d4e466df5d28511
products:
  - Salesforce Platform
---

# Unbundled Promotions: A Deeper Look

Now that we know the main custom objects involved in an unbundled promotion, let’s step through the different phases of the promotion and check the status of these objects at each phase.

Here’s a graphic that shows an unbundled promotion of two work items and how the associated objects are connected.

![Relationship diagram for the objects involved in unbundled promotions, such as Work Item, Work Item Promote, Merge Result, Deployment Result, and more.](https://developer.salesforce.com/media/devops-center-dev/devops_center_dev_unbundled_promotion.png)

When a user initiates an unbundled promotion, DevOps Center creates a record of Work Item Promote for every work item in the promotion. Each work item is still associated with a feature branch in the user’s source control repository, so each of these branches must be merged into the branch associated with the target stage environment. This relationship means that every Work Item Promote record has an associated Merge Result record. But there’s only one metadata deployment for the entire promotion (to the associated stage environment), so each Work Item Promote record points to a shared record of Deployment Result.

Let’s start! For our example, assume a user promotes a single work item (WI-000003) from the Integration stage to UAT. In this example, the promotion is initiated in the DevOps Center UI.

## State Before a Promotion

Here’s WI-000003 in DevOps Center, ready to be promoted.

![DevOps Center showing work item WI-000003 ready to be promoted from the Integration stage to UAT stage.](https://developer.salesforce.com/media/devops-center-dev/devops_center_dev_state_before.png)

Here’s the state of the existing custom object records associated with the unbundled promotion before it begins. Not all objects and fields are listed, only the ones that are interesting and relevant.

**Work Item**

-   `Status`: NULL. See [How DevOps Center Uses Asynchronous Operations](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/devops-center-dev-asynch.md) for more information.
-   `Promoted`: TRUE
-   `Review Remote Reference`: Unique ID of the change request between this work item’s feature branch and the target stage.

**Pipeline Stage:** `Status` is NULL. See [How DevOps Center Uses Asynchronous Operations](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/devops-center-dev-asynch.md) for more information.

DevOps Center created this **Work Item Promote** record when the work item was previously promoted from the Approved Work Item stage to Integration.

-   `Work Item`: WI-000003
-   `Pipeline Stage`: Integration
-   `Status`: A reference to an Async Operation Result record in the Completed status.

## State During a Promotion

The user now promotes the work item from the Integration stage to the UAT stage by selecting the item and clicking **Promote Selected**. Here’s the promotion in progress:

![DevOps Center showing a promotion into the UAT stage in progress.](https://developer.salesforce.com/media/devops-center-dev/devops_center_dev_state_during.png)

Let’s further split this phase into two subphases:

-   Immediately after a user clicks **Promote Selected**.
-   The moment when the Heroku application takes over.

Immediately after the user clicks **Promote Selected**, DevOps Center queues the promotion and updates the object model.

DevOps Center creates a new **Async Operation Result**.

-   `Status`: In Progress
-   `Operation`: AD_HOC_PROMOTE
-   `Message`: The asynchronous process regularly updates this field with the current status.

On the existing **Work Item**, `Status` is the ID of the new Async Operation Result record.

On the existing **Pipeline Stage**, `Status` is the ID of the new Async Operation Result record.

DevOps Center creates a new **Work Item Promote** for the current promotion from the Integration stage to UAT.

-   `Work Item`: WI-000003
-   `Pipeline Stage`: UAT
-   `Status`: ID of the new Async Operation Result record.

DevOps Center creates a new **Deployment Result**.

DevOps Center creates a new **Merge Result**.

-   `Source Branch`: The feature branch associated with the work item.
-   `Target Branch`: The branch associated with the UAT stage.

DevOps Center then fires off a request to Heroku to perform the async processing, such as deploying metadata to the appropriate environment and merging branches. Here’s what the object model looks like when Heroku takes over.

**Async Operation Result:** `Message` contains status messages based on the state of the promotion.

**Deployment Result:** `Deployment Id` is the metadata deployment ID for this promotion. DevOps Center sets this value as soon as the user initiates the promotion.

**Merge Result**

-   `Remote Reference`: Merge ID (called a SHA in GitHub) of the merge commit from the feature branch to the target stage’s branch.
-   `Previous Remote Reference`: The SHA of the target stage’s branch before this work item was merged.

## State When a Promotion Succeeds

Hurray, the promotion succeeded, and our work item has been promoted to the UAT stage!

![DevOps Center showing a successful promotion of WI-000003 to the UAT stage.](https://developer.salesforce.com/media/devops-center-dev/devops_center_dev_state_success.png)

Here’s the final state of the objects after a successful promotion.

**note:** After a successful promotion, DevOps Center also performs a rebase of the feature branch associated with the work item. This section doesn’t go into detail about rebasing; we plan to provide this information in the future. After a successful promotion, DevOps Center often performs other operations, such as rebasing or deleting feature branches. These details aren’t discussed in this section; stay tuned for more information at a later date.

**Async Operation Result**

-   `Status`: Completed
-   `Message`: Promotion Completed

**Deployment Result:** `Completion Date` is the date and time when the deployment completed.

**Merge Result:** `Merge Date` is the date and time when the merge was completed.

**Work Item**

-   `Status`: NULL
-   `Branch`: Updated with start and end SHAs of the branch after it has been rebased.
-   `Rebase Branch`: Updated with the start and end SHAs of the feature branch after the initial promotion into the pipeline. This field is only created after the initial promotion.

**Pipeline Stage:** `Status` is NULL.

## State When a Promotion Fails

Sadly, promotions occasionally encounter an error and fail. Let’s see what the state of the custom objects looks like in this case.

**Async Operation Result**

-   `Status`: ERROR
-   `Message`: Error message from the async processing.
-   `Error Details`: If available, a stack trace or other detailed error information.

**Deployment Result**

-   `Deployment Id`: NULL
-   `Completion Date`: NULL

**Merge Result**

-   `Merge Date`: NULL
-   `Remote Reference`: NULL
-   `Previous Remote Reference`: NULL

**Work Item:** `Status` is NULL.

**Pipeline Stage:** `Status` is NULL.

## Variation: Multiple Work Items

In the previous unbundled promotion flow, only one work item was promoted. But you can also perform an unbundled promotion of multiple work items at the same time. The resulting flow is similar to the single work item flow, but with these differences:

-   For each Work Item record, DevOps Center creates a unique Work Item Promote record and a unique Merge Result record.
-   But all Work Item Promotes records that are being promoted together share a single Deployment Result and Async Operation Result.

## Variation: Externally Merged Change Request

In the previous unbundled promotion flow, DevOps Center merged the change request in the source control repository. But a developer can also [merge a change request externally](https://help.salesforce.com/s/articleView?id=platform.devops_center_promotion_outside.htm&type=5), such as through the GitHub UI. The resulting flow is similar to the non-external merge flow, but with a few key differences.

The beginning state of the custom objects, before the promotion, is the same as described in [this section](#state-before-a-promotion). But then the user decides to externally merge the change (pull) request in the source control repository.

This screenshot shows the user merging changes from the GitHub feature branch for WI-000005 to the `doce-uat` branch (which is associated with the UAT pipeline stage) using the recommended Squash and Merge option. DevOps Center created this pull request in GitHub when WI-000005 was promoted to the Integration stage.

![GitHub UI showing a pull request to merge the WI-000003 feature branch into a stage branch, with Confirm Squash and Merge button circled.](https://developer.salesforce.com/media/devops-center-dev/devops_center_dev_github_merge.png)

At this point, the changes are in a partially promoted state because they’ve been merged but not yet deployed. DevOps Center alerts the user both in the work item itself and in the pipeline:

![DevOps Center alerting the user that their environment is out of sync because a merge was made outside of DevOps Center.](https://developer.salesforce.com/media/devops-center-dev/devops_center_dev_state_out_sync.png)

Here’s the state of the object model after the external merge but before the user clicks **Complete Promotion** in DevOps Center. Both records are new.

DevOps Center creates a new **Work Item Promote** for the current undeployed promotion from the Integration stage to UAT.

-   `Work Item`: WI-000005
-   `Pipeline Stage`: UAT

DevOps Center creates a new **Merge Result**.

-   `Source Branch`: The feature branch associated with the work item.
-   `Target Branch`: The branch associated with the UAT stage.
-   `Remote Reference`: Merge ID (called a SHA in GitHub) of the merge commit from the feature branch to the target stage’s branch.
-   `Previous Remote Reference`: ID of the commit in the target stage’s branch before the merge happened.
-   `Remote Reference Date`: The date the external merge occurred.

After the user clicks Complete Promotion, DevOps Center continues processing as described in [State During a Promotion](#state-during-a-promotion), except that some records exist, such as Work Item Promote and Merge Result. The rest of the promotion is the same.

