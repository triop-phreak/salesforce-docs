---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a951b00c90709326ca66ec877f3ce82ea7a412a6a95ff0c0b35ca3412e4d80f
title: Enter In-Kind Gift Commitments in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_enter_in_kind_gift_commitments.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_enter_in_kind_gift_commitments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab086fa55ae76467f04ca93df0d2f08d72569fcfed60ab37acf4a0a468379ea8
description: An in-kind gift is a donation of goods or services, rather than a cash donation, to a nonprofit organization. To enter in-kind gifts into Salesforce, enter them as gift commitments.
products:
  - Education Cloud
release: "264"
---
# Enter In-Kind Gift Commitments in Education

An in-kind gift is a donation of goods or services, rather than a cash donation, to a nonprofit organization. To enter in-kind gifts into Salesforce, enter them as gift commitments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66202e36">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d66202e36 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d66202e36 ">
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66202e84">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66202e87">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66202e84 ">To create gift commitments:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d66202e87 ">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full Access permission
                  set</a></p>
            </td>

          </tr>
        </tbody>
      </table>

Some organizations accept non-monetary gifts from constituents and their community. For example, a nonprofit food pantry accepts donations of food, paper goods, or household cleaning products. A nonprofit after-school program accepts donations of computers, school supplies, or books. You can log the value of these donations as gift commitments in Salesforce.

For in-kind gifts, it's important to distinguish between a thank-you acknowledgment and a receipt. Make sure that you're in compliance with the applicable laws on how non-monetary gifts are recorded and acknowledged in your country or municipality.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note If you don't see the in-kind donation fields on your New Gift Commitment entry form, your Salesforce admin can add them to the page layout. For more information, see [Configure Page Layouts](https://help.salesforce.com/s/articleview?id=sfdo.sfdo_edit_page_layouts.htm).

1. From the App Launcher (![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/resources-product/images/fundraising/icon_applauncher.png)), find and select **Gift Commitments**.
2. Click **New**.
3. Enter the required donor details and a name for the commitment.
4. Enter a description of the in-kind gift.
5. If this in-kind gift is a non-recurring gift commitment that the donor pays in one or more installments, select the **Custom** frequency.
    
    The scheduling options change based on the schedule type that you select.
6. If this donation is associated with an opportunity and campaign, enter that information.
7. Complete these in-kind gift fields.
    1. To indicate that this donation is an in-kind gift of non-monetary assets, select **Asset Transfer Expected**.
    2. In Total Asset Present Value, enter the total current value of the committed assets for the in-kind gift.
        
        The present value is the value of the assets if they were to be sold in the current marketplace.
    3. In Expected Asset Transfer Date, enter the expected date of transferring the committed assets for the in-kind gift.
    4. In Total Expected Asset Transfer Value, enter the total expected value of the committed assets when they're transferred for the in-kind gift.
    5. In Expected Asset Maturity Date, enter the expected maturity date of the committed assets for the in-kind gift.
    6. In Total Expected Asset Maturity Value, enter the expected maturity value of the committed assets for the in-kind gift.
        
        If you don’t see these fields on your new gift commitment form, it's likely that your Salesforce admin chose to include fewer fields to meet your nonprofit's in-kind gift needs.
8. Save your work.