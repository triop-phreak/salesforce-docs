---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74916d05e2430eaab401645a7fac0f3c0e4166f43aeb888794af080e65b227ec
title: Tool Descriptions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_mcp_tool_desc.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_mcp_tool_desc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dec713a13f8ca562c2955bf5dba762030d864379f52ca8202180e6075b221e6b
description: Find detailed descriptions and sample prompts for each tool.
products:
  - Salesforce Platform
release: "264"
---
# Tool Descriptions

Find detailed descriptions and sample prompts for each tool.

## Lifecycle Center MCP Tools

Work Item

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d22028e35">Tool</th>
        <th class="slds-cell-wrap" scope="col" id="d22028e38">Description</th>
        <th class="slds-cell-wrap" scope="col" id="d22028e41">Sample Prompts</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Tool" headers="d22028e35"><code>list_devops_center_work_items</code></td>
        <td class="slds-cell-wrap" data-label="Description" headers="d22028e38">List all the work items for a specific&nbsp;Lifecycle Center project.</td>
        <td class="slds-cell-wrap" data-label="Sample Prompts" headers="d22028e41">
          <ul>
            <li>“List my Work Items for this sprint along with their branches.”</li>

            <li>“Give me a list of active Work Items with their environments and target branches.”</li>

            <li>“Fetch all the Work Items I'm assigned to and show their promotion paths.”</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Tool" headers="d22028e35"><code>list_devops_center_projects</code></td>
        <td class="slds-cell-wrap" data-label="Description" headers="d22028e38">List all Lifecycle Center projects in a specific org.</td>
        <td class="slds-cell-wrap" data-label="Sample Prompts" headers="d22028e41">
          <ul>
            <li>“Can you list out all the projects in Lifecycle Center for me?”</li>

            <li>“What are the Lifecycle Center projects currently in this org?”</li>

            <li>“I'd like to see all the active Lifecycle Center projects.”</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Tool" headers="d22028e35"><code>checkout_devops_center_work_item</code></td>
        <td class="slds-cell-wrap" data-label="Description" headers="d22028e38">Clone and open a Lifecycle Center work item’s branch in your local development
          environment.</td>
        <td class="slds-cell-wrap" data-label="Sample Prompts" headers="d22028e41">
          <ul>
            <li>“Check out my WI-001234 and prepare the environment”</li>

            <li>“Start work on WI-001234. Open the branch and show me the details.”</li>

            <li> “Switch to the branch for WI-001234 and display the associated Work Item
              description.”</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Tool" headers="d22028e35"><code>commit_devops_center_work_item</code></td>
        <td class="slds-cell-wrap" data-label="Description" headers="d22028e38">Commit local changes to a Lifecycle Center work item's feature branch.</td>
        <td class="slds-cell-wrap" data-label="Sample Prompts" headers="d22028e41">
          <ul>
            <li>“Commit my changes with message 'Fix bug in account logic' and tie it to WI-001092.”</li>

            <li>“Make a commit on the active feature branch and tie it to WI-009999,&nbsp; use message 'Initial
              DevOps logic.”</li>

            <li>“Commit my changes to the work item.”</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Tool" headers="d22028e35"><code>update_devops_center_work_item_status</code></td>
        <td class="slds-cell-wrap" data-label="Description" headers="d22028e38">Update the status of a Lifecycle Center work item to In Progress or Ready to
          Promote.</td>
        <td class="slds-cell-wrap" data-label="Sample Prompts" headers="d22028e41">
          <ul>
            <li>“Start working on the work item. This is the repo path- /Users/project/Solar”</li>

            <li>“The review is complete for WI-000789. Update its status to Ready to Promote.”</li>

            <li>“Mark WI-001234 as ready to promote."</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Tool" headers="d22028e35"><code>check_devops_center_commit_status</code></td>
        <td class="slds-cell-wrap" data-label="Description" headers="d22028e38">Check the current status of a work item committed to Lifecycle Center.</td>
        <td class="slds-cell-wrap" data-label="Sample Prompts" headers="d22028e41">
          <ul>
            <li>“What's the status of the commit for work item WI-000001?”</li>

            <li>“Can you check the commit request status for the latest work item?”</li>

            <li>“Is the commit for work item 000456 still pending?”</li>

          </ul>

        </td>
      </tr>
    </tbody></table>

Pull Request

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d22028e204">Tool</th>
        <th class="slds-cell-wrap" scope="col" id="d22028e207">Description</th>
        <th class="slds-cell-wrap" scope="col" id="d22028e210">Sample Prompts</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Tool" headers="d22028e204"><code>create_devops_center_pull_request</code></td>
        <td class="slds-cell-wrap" data-label="Description" headers="d22028e207">Create a pull request from a Lifecycle Center work item's feature branch.</td>
        <td class="slds-cell-wrap" data-label="Sample Prompts" headers="d22028e210">
          <ul>
            <li>“Create a pull request for Work Item and merge it into integration.”</li>

            <li>“Open a PR from my current feature branch to the integration branch.”</li>

            <li>“Create and register a PR to Lifecycle Center from my latest pushed commits.”</li>

          </ul>

        </td>
      </tr>
    </tbody></table>

Pipeline and Deployment

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d22028e248">Tool</th>
        <th class="slds-cell-wrap" scope="col" id="d22028e251">Description</th>
        <th class="slds-cell-wrap" scope="col" id="d22028e254">Sample Prompts</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Tool" headers="d22028e248"><code>resolve_devops_center_deployment_failure</code></td>
        <td class="slds-cell-wrap" data-label="Description" headers="d22028e251">Identify the deployment issue and apply a fix to resolve it.</td>
        <td class="slds-cell-wrap" data-label="Sample Prompts" headers="d22028e254">
          <ul>
            <li>“Apply a fix for the INVALID_REFERENCE error on WI-001234’s deployment.”</li>

            <li>“Investigate ‌the deployment failure.”</li>

            <li>“Heal the deployment failure for promotion of WI-001234 .” automatically.</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Tool" headers="d22028e248"><code>promote_devops_center_work_item</code></td>
        <td class="slds-cell-wrap" data-label="Description" headers="d22028e251">Promote an approved work item to the next stage in the Lifecycle Center
          pipeline.</td>
        <td class="slds-cell-wrap" data-label="Sample Prompts" headers="d22028e254">
          <ul>
            <li>“Deploy my current feature branch to the UAT sandbox.”</li>

            <li>“Promote the approved work item WI-001234 to the UAT environment.”</li>

            <li>“Release WI-001234 to UAT.”</li>

          </ul>

        </td>
      </tr>
    </tbody></table>

Conflict Resolution

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d22028e316">Tool</th>
        <th class="slds-cell-wrap" scope="col" id="d22028e319">Description</th>
        <th class="slds-cell-wrap" scope="col" id="d22028e322">Sample Prompts</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Tool" headers="d22028e316"><code>detect_devops_center_merge_conflict</code></td>
        <td class="slds-cell-wrap" data-label="Description" headers="d22028e319">Identify merge conflicts between a Lifecycle Center work item’s feature branch and its
          target branch.</td>
        <td class="slds-cell-wrap" data-label="Sample Prompts" headers="d22028e322">
          <ul>
            <li>“Analyze the merge conflict for my current branch against the dev branch.”</li>

            <li>“Help me understand the conflict that's preventing WI-001234 from being promoted?”</li>

            <li>“Explain why my feature branch has a conflict?”</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Tool" headers="d22028e316"><code>resolve_devops_center_merge_conflict</code></td>
        <td class="slds-cell-wrap" data-label="Description" headers="d22028e319">Apply a selected resolution method to a merge conflict.</td>
        <td class="slds-cell-wrap" data-label="Sample Prompts" headers="d22028e322">
          <ul>
            <li>“Resolve the conflict in <samp class="filepath">profile-meta.yml </samp>by merging both
              changes.”</li>

            <li>“Resolve the conflict by keeping ‌current changes.”</li>

            <li>"Accept all incoming changes for all conflicting files.”</li>

          </ul>

        </td>
      </tr>
    </tbody></table>

## DevOps Center (Managed Package) MCP Tools

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d22028e388">Tool</th>
        <th class="slds-cell-wrap" scope="col" id="d22028e391">Description</th>
        <th class="slds-cell-wrap" scope="col" id="d22028e394">Sample Prompts</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Tool" headers="d22028e388"><code>detect_devops_center_merge_conflict</code></td>
        <td class="slds-cell-wrap" data-label="Description" headers="d22028e391">Identify merge conflicts between a DevOps Center work item’s feature branch and its
          target branch.</td>
        <td class="slds-cell-wrap" data-label="Sample Prompts" headers="d22028e394">
          <ul>
            <li>“Show me a summary of the current merge conflicts for work item WI-000007.”</li>

            <li>“Summarize the merge conflicts between my current branch and main.”</li>

            <li>“Why does my feature branch have a conflict?”</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Tool" headers="d22028e388"><code>resolve_devops_center_merge_conflict</code></td>
        <td class="slds-cell-wrap" data-label="Description" headers="d22028e391"> Apply a selected resolution method to a merge conflict.</td>
        <td class="slds-cell-wrap" data-label="Sample Prompts" headers="d22028e394">
          <ul>
            <li>“Resolve the conflict in <samp class="filepath">profile-meta.yml</samp> by merging both
              changes.”</li>

            <li>“Resolve the conflict by keeping my current changes.”</li>

            <li>“Accept all incoming changes for all conflicting files.”</li>

          </ul>

        </td>
      </tr>
    </tbody></table>