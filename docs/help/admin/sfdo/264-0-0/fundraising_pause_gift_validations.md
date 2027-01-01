---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 439a54dade93fc5ba066fe3410c6b43f8025c8c24b88a358dd0a4d263453d582
title: Pause Gift Validations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_pause_gift_validations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_pause_gift_validations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb1565cc917f4797b3b9e57a9dba397cf467ad6e0e63121dbc2a798b3b6072f2
description: Minimize friction during bulk data migrations by pausing validations on gift transactions, gift commitments, and gift commitment schedules.
products:
  - Nonprofit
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41820e38">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d41820e38 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d41820e38 ">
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41820e84">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41820e87">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41820e84 ">To configure Fundraising settings:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d41820e87 ">
              <p style="margin-bottom:0;" dir="ltr">Fundraising_Admin permission set group</p>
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