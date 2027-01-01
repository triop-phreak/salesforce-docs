---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba38a0e8f17f11a9fda53b3a13ca0af3b7615f6604be411665739da16c084f3c
title: Create a Gift Batch in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_create_gift_batch.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_create_gift_batch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af8e3d83728fbc081baba3b614268d5bbbad3cfcf51b2d69b8df41a4dd4c2c62
description: Quickly add multiple gift entries that use the same set of fields by creating a gift batch and process the collection of gift entries together. Every gift batch has an associated template that defines a set of fields and their display order in a gift entry. Fundraising provides a default template, and you can create customized templates to meet your unique gift entry needs.
products:
  - Nonprofit
release: "264"
---
# Create a Gift Batch in Nonprofit

Quickly add multiple gift entries that use the same set of fields by creating a gift batch and process the collection of gift entries together. Every gift batch has an associated template that defines a set of fields and their display order in a gift entry. Fundraising provides a default template, and you can create customized templates to meet your unique gift entry needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33898e40">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d33898e40 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d33898e40 ">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions with Nonprofit Cloud
              </p>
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33898e85">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33898e88">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33898e85 ">To create a gift batch:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d33898e88 ">
              <p style="margin-bottom:0;" dir="ltr">FundraisingAccess permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher (![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/resources-product/images/fundraising/icon_applauncher.png)), find and select **Gift Batches**.
2. Click **New**.
3. For Screen Template Name, keep the default selection or, if you have custom templates, select the appropriate template.
4. To perform the validation check during gift batch processing, specify values in Estimated Gift Count and Estimated Batch Value, and then select **Total Gift Value Match**.
5. Save your changes.

After you create a gift batch, add gift entries to the gift batch to process them all at once.

SEE ALSO

- [Fundraising Flows](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_flows.htm&release=264.0.0&type=5 "Learn about the flows that are included in Fundraising.")
- [Gift Entry Grid Templates](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_create_and_manage_geg_templates.htm&release=264.0.0&type=5 "Customize the Gift Entry Grid with multiple templates to build targeted and efficient experiences that help users to capture the right gift data quickly and accurately.")
- [Process a Gift Batch](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_process_gift_batch.htm&release=264.0.0&type=5 "Add gift entries to a gift batch to process them all at once. For a gift batch to process successfully, every gift entry must process without any errors.")