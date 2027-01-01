---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d844917e9bb45014f371a15dd5f7728342433445b7c5f11235ef0beeadbe183b
title: Delete Open Time Item Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_email_campaign_template_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_email_campaign_template_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c1c8a21abe8d87c3a678418a80c403033cbc9da0b3f36a4375e1a95b6fd5cc4
description: Delete unassigned open time item templates.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Delete Open Time Item Templates

Delete unassigned open time item templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86468e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86468e38 ">To delete an open time item template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86468e38 ">A role with Item Template Publish/Delete permissions</td>

          </tr>
        </tbody>
      </table>

Before you can delete an open time item template, you must delete any campaigns that use the template. If you try to delete an open time item template with associated campaigns, you receive an error message that lists those campaigns.

Before you delete a published Open Time Email campaign, consider whether any emails were sent for that campaign. Deleting a published email campaign breaks image links. If a recipient opens an email from a deleted Open Time Email campaign, they see broken image links.

1. In the **Channels & Campaigns** section of the main navigation, select **Email > Open Time Item Templates**.
2. Select the open time item template you want to delete and click **Delete**.
3. Confirm that you want to delete the template.