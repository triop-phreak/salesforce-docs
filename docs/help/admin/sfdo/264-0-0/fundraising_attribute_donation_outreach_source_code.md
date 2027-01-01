---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 054942da2e7ac09dfc1c913a6160959848d139d0b487f10ed6d6db4267ff2767
title: Attribute a Donation to an Outreach Source Code in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_attribute_donation_outreach_source_code.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_attribute_donation_outreach_source_code.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b22b879e1c98d59bbf1bddf0f7a5f609174a0c4029d99b44a1fcbb431d27236b
description: Attribute a donation to an outreach source code from any gift entry page.
products:
  - Nonprofit
release: "264"
---
# Attribute a Donation to an Outreach Source Code in Nonprofit

Attribute a donation to an outreach source code from any gift entry page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38146e36">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d38146e36 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d38146e36 ">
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38146e82">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38146e85">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38146e82 ">To add an outreach source code to a gift
            entry or gift transaction:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d38146e85 ">
            <p style="margin-bottom:0;" dir="ltr">FundraisingAccess permission set</p>
          </td>

        </tr>
      </tbody>
    </table>

1. Start a new gift entry or gift transaction.
2. Enter the gift details and then select the campaign and code.
3. In Outreach Source Code, select the code that solicited the donation.
    
    The Campaign field will auto-populate based on the source code selected.
4. Save your work.

The Outreach Source Code page contains details of the code and an Outreach Summary that shows the key outreach, donor, and gift metrics on the outreach effort. The Outreach Summary appears when Data Pipelines is turned on and the Data Processing Engine (DPE) is configured.

SEE ALSO

- [Set Up and Configure Fundraising](https://help.salesforce.com/s/articleView?id=sfdo.npc_fr_set_up_configure_fundraising.htm&language=en_US)