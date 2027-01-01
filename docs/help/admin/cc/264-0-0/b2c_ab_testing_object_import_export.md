---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 585923f3070e4a9500fe3cbbb503262cef8a000b4ee2ffde710259b020c7d18e
title: A/B Test Import and Export for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_ab_testing_object_import_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_object_import_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56dd8dab1d9f0de8ee045bdd3dd92233f198b7f100c49a97cac4689cd70d7e2d
description: Import and export A/B test configurations in B2C Commerce to back up tests, replicate them from staging to production, or migrate them in a site import/export bundle. You don't need to recreate the tests manually in Business Manager.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# A/B Test Import and Export for B2C Commerce

Import and export A/B test configurations in B2C Commerce to back up tests, replicate them from staging to production, or migrate them in a site import/export bundle. You don't need to recreate the tests manually in Business Manager.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Using B2C Commerce for A/B testing is supported only for SiteGenesis and SFRA storefronts.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Use the abtest.xsd schema to import and export A/B tests. All A/B test child elements are optional to allow support for different import modes. Run an Update mode import to update certain attributes of an A/B test, but not affect other attributes of the test. Or run a Delete mode import, where you only specify the ID of the A/B test to delete. In both cases, omit the irrelevant elements from the file.

The `<participation>` element supports a _replace_ semantic. In Update or Merge modes, omit this element so that the related attributes of an A/B test remain unchanged. If you include the element, provide its contents in their entirety. For example, the `<participation>` element also requires the `<expiration>` element. The `<trigger>` element is optional.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:39.0625%">
        <col style="width:60.9375%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67837e65">Object Information</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67837e68">Details</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Object Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d67837e65 ">Schema file</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d67837e68 ">abtest.xsd</td>

        </tr>
        <tr class="">
          <td data-label="Object Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d67837e65 ">Business Manager import and export location</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d67837e68 ">
            <p>Manually import or export A/B test configurations by clicking App Launcher <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png" alt="App Launcher"></span><span class="menucascade"><strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Online Marketing</strong> | <strong class="uicontrol">Import &amp; Export Online Marketing</strong></span>.</p>
            <p style="margin-bottom:0;">Use the <strong class="uicontrol">A/B Tests (XML)</strong> setting.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d67837e65 ">Pipelets</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d67837e68 ">
            <ul>
              <li>ExportABTests</li>

              <li>ImportABTests</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Import and Export in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_import_and_export.htm&release=264.0.0&type=5 "The B2C Commerce application environment is designed to facilitate backend integration. You can import data from other systems into the B2C Commerce environment and export B2C Commerce data to backend systems.")
- [A/B Test Participants for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_participants.htm&release=264.0.0&type=5 "Customer groups and the participation expiration determine which shoppers are in an A/B test and how long each shopper stays in the same test segment. Only shoppers who allow tracking are eligible.")
- [A/B Test Participation Triggers for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_participation_triggers.htm&release=264.0.0&type=5 "A participation trigger is the shopper action that places a shopper in an A/B test, such as entering the site, viewing a category page or the homepage, or calling a pipeline. Choose the trigger that matches where shoppers see the test experience, because B2C Commerce calculates metrics only after a shopper participates.")