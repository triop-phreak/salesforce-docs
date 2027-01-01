---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03f7fad991535e7dbddcd7f734aee4f6081bbd24f460e0255398ab347faffe30
title: Using Block Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_create_using_block_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_create_using_block_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7754b8011ceaf52b418683438447742a13f6704fa551a61218ba1b055741f55
description: Block randomization involves creating research study randomization blocks. Each block consists of several research study randomization block slots, which are linked to specific research study comparison groups.
products:
  - Life Sciences
release: "264"
---
# Using Block Generation

Block randomization involves creating research study randomization blocks. Each block consists of several research study randomization block slots, which are linked to specific research study comparison groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

Ensure you complete the basic data setup before starting block randomization.

- Create Research Study Comparison Group records with allocation ratios.
- Create a Research Study Randomization record.

## Block Generation

If you want to set up block generation during the research study randomization set up phase, you can use the built-in invocable action Generate Research Study Blocks to facilitate block generation. Generating randomization blocks before candidate assignment helps trial managers check the quality of the randomization for the configured parameters and iterate until the randomization quality meets the customer’s satisfaction.

This invocable action, which is also available as a REST endpoint, can generate research study randomization blocks based on the configuration you chose in the research study randomization.

The action takes the Research Study Randomization ID and the Research Study Target Count as input values. It returns the generated block IDs based on the defined configuration in the Research Study Randomization.

You can trigger the invocable action in various ways, including flows, Apex, or a REST API call.

## Invoke Block Generation Invocable Action Using Flows

You can create a screen flow to invoke the Generate Research Study Blocks invocable action. your flow should meet these criteria.

- The flow must have a research study randomization record ID as a input variable.
- The flow must collect the number of research study candidates meant to be part of the block randomization.
- The flow must use the invocable action Generate Research Study Blocks.
- This invocable action must use the research study randomization record ID and candidate count as input parameters.
- If required, the flow can display the result of the action element inside a screen element.

## Launch this Flow from an Object Page

You can launch this flow from an object page using a quick action. To create a quick action and add it to a page layout, see [Create Quick Actions](https://help.salesforce.com/s/articleView?id=sfdo.OFM_Create_Quick_Actions.htm&language=en_US).

For example, you can create a quick action in a research study randomization. After the quick action is setup, you can use it to trigger the flow from research study randomization records. The blocks are generated according to the configuration defined in the research study randomization.