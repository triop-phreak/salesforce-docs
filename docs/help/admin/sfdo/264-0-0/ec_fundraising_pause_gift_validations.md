---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50beee61ea3732dd73ee90a622be16e6c4072948af380b910080a03e9b72ff31
title: Pause Gift Validations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_pause_gift_validations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_pause_gift_validations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 845f8fb4ef7b2bf0db566653b6efb2ee76a57d863539272e2190585ee6d3df9b
description: Minimize friction during bulk data migrations by pausing validations on gift transactions, gift commitments, and gift commitment schedules.
products:
  - Education Cloud
release: "264"
---
# Pause Gift Validations

Minimize friction during bulk data migrations by pausing validations on gift transactions, gift commitments, and gift commitment schedules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105810e38">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d105810e38 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d105810e38 ">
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105810e87">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105810e90">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105810e87 ">To configure Fundraising settings:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d105810e90 ">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full
                  Access permission set</a></p>
            </td>

          </tr>
        </tbody>
      </table>

Only pause these gift validations during bulk data imports or migration. To preserve data integrity, turn off the Pause Gift Validation settings before go-live.

1. In Setup, search for Fundraising, and select **Fundraising Settings**.
2. Scroll to Pause Gift Validations.
3. To pause gift validations during bulk data migrations, turn on any of these settings, as needed.
    - Pause Gift Transaction Validations
    - Pause Gift Commitment Validations
    - Pause Gift Commitment Schedule Validations

Turn off these settings when your migration is complete.