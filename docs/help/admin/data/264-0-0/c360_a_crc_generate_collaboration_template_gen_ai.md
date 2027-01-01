---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a829c04e1cdbd0b7f8fbe7442c62f9575bdf8100aacebfd9625762ffb4ca2e0d
title: Generate a Collaboration Template with Generative AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crc_generate_collaboration_template_gen_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crc_generate_collaboration_template_gen_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f38a7c38b47b6983187391c489e42e886c6f4b3df671aff831315e85742cbc7
description: Describe your use case, and Einstein generative AI generates a custom collaboration template for your clean room package.
products:
  - Data 360
release: "264"
---
# Generate a Collaboration Template with Generative AI

Describe your use case, and Einstein generative AI generates a custom collaboration template for your clean room package.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d65216e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65216e57 ">To generate a custom collaboration template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65216e57 ">Data Cloud Architect permission set</td>

          </tr>
        </tbody>
      </table>

Generating a template with AI is optional and requires an additional license. If you don't use AI, create a custom collaboration template by downloading and editing the sample template when you create the clean room package. See [Create a Clean Room Package](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_create_clean_room_package.htm&type=5&language=en_US).

**Before You Begin**

To generate a custom collaboration template with Einstein, [turn on Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US&type=5) and [enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US&type=5).

1. In Data Cloud Setup, in the Quick Find box, enter Clean Room Collaboration, and then select **Clean Room Packages**.
2. Click **Generate Collaboration Template**.
3. Describe your use case. Include the data tables and columns that the collaboration uses, and describe the query results that you want.
4. Click **Generate**. Einstein generative AI generates a JSON file for your collaboration template based on your description.
5. Review the generated JSON file, and make any needed changes. For guidelines on JSON structure, see [Custom Collaboration Template Sample JSON](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_custom_collab_template_json.htm&language=en_US&type=5).

When you create a clean room package, upload the generated template.