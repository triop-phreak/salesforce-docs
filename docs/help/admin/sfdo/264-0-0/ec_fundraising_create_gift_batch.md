---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb714156a2203df2832a22b1eaba7b12aa4c71365b8f555f77538152b7c19aca
title: Create a Gift Batch in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_create_gift_batch.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_create_gift_batch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbeb9b62334135a46977f7fe3060b30f9c1114eb39bbccb059e67f302fe68624
description: Quickly add multiple gift entries that use the same set of fields by creating a gift batch and process the collection of gift entries together. Every gift batch has an associated template that defines a set of fields and their display order in a gift entry. Fundraising provides a default template, and you can create customized templates to meet your unique gift entry needs.
products:
  - Education Cloud
release: "264"
---
# Create a Gift Batch in Education

Quickly add multiple gift entries that use the same set of fields by creating a gift batch and process the collection of gift entries together. Every gift batch has an associated template that defines a set of fields and their display order in a gift entry. Fundraising provides a default template, and you can create customized templates to meet your unique gift entry needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92853e40">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d92853e40 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d92853e40 ">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
                and <strong>Developer</strong> Editions with Education Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92853e88">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92853e91">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92853e88 ">To create a gift batch:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d92853e91 ">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full Access permission set</a></p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher (![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/resources-product/images/fundraising/icon_applauncher.png)), find and select **Gift Batches**.
2. Click **New**.
3. For Screen Template Name, keep the default selection or, if you have custom templates, select the appropriate template.
4. To perform the validation check during gift batch processing, specify values in Estimated Gift Count and Estimated Batch Value, and then select **Total Gift Value Match**.
5. Save your changes.

After you create a gift batch, add gift entries to the gift batch to process them all at once.

SEE ALSO

- [Fundraising Flows](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_flows.htm&release=264.0.0&type=5 "Learn about the flows that are included in Fundraising.")
- [Gift Entry Grid Templates](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_create_and_manage_geg_templates.htm&release=264.0.0&type=5 "Customize the Gift Entry Grid with multiple templates to build targeted and efficient experiences that help users to capture the right gift data quickly and accurately.")
- [Process a Gift Batch](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_process_gift_batch.htm&release=264.0.0&type=5 "Add gift entries to a gift batch to process them all at once. For a gift batch to process successfully, every gift entry must process without any errors.")