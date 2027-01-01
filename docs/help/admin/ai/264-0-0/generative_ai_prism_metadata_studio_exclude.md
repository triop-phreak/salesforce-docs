---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c9cf56b07ddcfbaf670689c8a3e65393fe0d15c3e744656ed0c415fd85511ff
title: Exclude Entities in the Metadata Studio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_prism_metadata_studio_exclude.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_prism_metadata_studio_exclude.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f72ce4086194595f31f518366121e3662c1d15c468ebd85387695c7ef75271d5
description: Use the exclude function when you want to exclude fields or objects that are no longer in use or are no longer relevant to agent use cases. If fields or objects are excluded, they're not used by Data Prism for grounding purposes. Exclusion only affects solutions that use Data Prism’s API.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Exclude Entities in the Metadata Studio

Use the exclude function when you want to exclude fields or objects that are no longer in use or are no longer relevant to agent use cases. If fields or objects are excluded, they're not used by Data Prism for grounding purposes. Exclusion only affects solutions that use Data Prism’s API.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Prism and Metadata Studio aren’t supported in Government Cloud Plus. Don’t turn on the feature in Government Cloud Plus orgs. Contact your Salesforce account executive for more details.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations, or <strong>Agentforce 1</strong> or <strong>Einstein 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d136401e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136401e70 ">To review metadata:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136401e70 ">
              <p>Metadata Studio User</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>
          </tr>
        </tbody>
      </table>

To exclude metadata entities:

1. From the App Launcher, select **Metadata Studio**
2. Select the required data source (if you have Data Cloud, all relevant dataspaces appear. If you have a Core App, the Core org appears.). You can only select one data source at a time, but you can validate the metadata for all your data sources if necessary.
3. To exclude an entity, select the dropdown and then select **Exclude**.
4. If you want to exclude more than one entity, select all the entities you’re excluding and then on the top right, click **Exclude**.