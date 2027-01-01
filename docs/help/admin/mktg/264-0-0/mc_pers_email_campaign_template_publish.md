---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e13372be82c26ef8b4281db189e2ce24ca231e92023bbe2d2ed5b96449526724
title: Publish Open Time Item Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_email_campaign_template_publish.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_email_campaign_template_publish.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 139f66a719fb792b9ada2b5bcbe15e524191f4debd0328a059de53f3897de499
description: Publish open time item templates to define a layout for recommendations in a recipe-driven Open Time Email campaign.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Publish Open Time Item Templates

Publish open time item templates to define a layout for recommendations in a recipe-driven Open Time Email campaign.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d84094e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84094e38 ">To publish an open time item template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84094e38 ">A role with Item Template Publish/Delete permissions</td>

          </tr>
        </tbody>
      </table>

After you publish an open time item template, you can’t change it. We recommend you finish modifying templates before you publish them. You can clone an open time item template and modify the clone.

Publishing an open time item template requires generating individual images for all items in your catalog. This process can take some time. If you've created multiple item templates (for example, 3) for a large catalog, we recommend that you publish them one at a time, allowing the sync to complete after publishing each template, rather than publishing all at once.

Marketing Cloud Personalization has limits for the number of open time item templates that you can publish. For more information, see [Limits for Marketing Cloud Personalization](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_limits.htm&release=264.0.0&type=5 "Learn about the limits and capabilities in Marketing Cloud Personalization.").

1. In the Channels & Campaigns section of the main navigation, select **Email > Open Time Item Templates**.
2. Select the unpublished open time item template.
3. If you want to make changes, click **Edit**. Otherwise, click **Publish**.
    
    The template’s state is “Publishing” while Personalization generates images for all products in your catalog.

When image generation is complete, Personalization publishes your open time item template, and it’s ready to use in Open Time Email campaigns.

#### See Also

- [Create an Open Time Item Template](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_email_campaign_template_create.htm&release=264.0.0&type=5 "Create open time item templates, which are used with content blocks, to define the layout for recommendations in a recipe-driven Open Time Email campaign.")