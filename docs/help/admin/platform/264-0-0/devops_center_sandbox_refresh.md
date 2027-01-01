---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff40f58d5c13e54e523f57f8ea79baad31a0c2b34ca874640dccceac2539010b
title: What Happens When a Sandbox Is Refreshed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_sandbox_refresh.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_sandbox_refresh.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a5e6a4d12e610268bbcb9b546f4812f8d18570ab3b1517e2f49f15b2a6c0e30
description: Refreshing a sandbox creates a new copy of the sandbox based on the production or sandbox org you copy it from.
products:
  - Salesforce Platform
release: "264"
---
# What Happens When a Sandbox Is Refreshed

Refreshing a sandbox creates a new copy of the sandbox based on the production or sandbox org you copy it from.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:47.393364928909946%">
        <col style="width:52.60663507109005%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26644e36">Permission Sets Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26644e36 ">To manage environments:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26644e36 ">DevOps Center Manager</td>

        </tr>
        <tr class="">
          <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26644e36 ">To access the named credentials required to authenticate to environments:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26644e36 ">sf_devops_InitializeEnvironments</td>

        </tr>
      </tbody>
    </table>

The sandbox refresh procedure creates a new org, copies the metadata and data from the source org, then deletes the old org after activation. Because the sandbox refresh results in deletion of the original org, DevOps Center loses connection with the original environment, but provides you the ability to swap the existing connected environment with the new environment. As part of the swap process, DevOps Center also ensures that the new environment is current with the latest source in the pipeline stage’s branch.

The way you initiate the swap is different depending on if you’re swapping a development environment or a pipeline environment.

## How to Tell That Your Dev Sandbox Was Refreshed

After a refreshed sandbox is activated, the connection is lost within DevOps Center because the refreshed sandbox has a new org ID. You’ll notice some clues when you go to update a work item that was connected to the sandbox.

- In the work item Changes tab, you now see Can’t determine the files to pull - Log in to development environment.
- You try to pull or commit changes, and you’re asked to log in.

When you try to log in, you get confirmation that the sandbox you’re trying to log into is no longer valid. Click the link to go to the Pipeline Environments page, where you can swap the sandbox and reconnect to it.

![Can't connect to environment because the sandbox was refreshed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/cant-connect-to-env.png)

## How to Tell That a Pipeline Sandbox Was Refreshed

In Pipeline Environments, you see a message on the pipeline stage telling you that DevOps Center can’t connect to the environment.

![Warning message on pipeline stage saying "Can't connect to this environment" with link to swap or log in.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/pipeline-env-needs-swap.png)

- **[Swap a Development Environment](https://help.salesforce.com/s/articleView?id=platform.devops_center_dev_environment_swap.htm&release=264.0.0&type=5)**  
    Swap a development environment with another development environment. If your development environment is a Developer or Developer Pro sandbox that was recently refreshed, the connection to the existing environment is no longer valid. You must swap the sandbox to reestablish the connection to it in DevOps Center.
- **[Swap a Pipeline Environment](https://help.salesforce.com/s/articleView?id=platform.devops_center_pipeline_environment_swap.htm&release=264.0.0&type=5)**  
    Swap a pipeline environment with another environment. If the pipeline environment is a sandbox that was recently refreshed, you must swap it before anyone can promote changes to the associated pipeline stage. The DevOps Center connection to the current environment is no longer usable.

#### See Also

- [_Salesforce Help_: Refresh a Sandbox](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_refresh.htm&type=5&language=en_US)