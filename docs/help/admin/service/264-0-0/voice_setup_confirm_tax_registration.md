---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e35770b0a6efc4b40c3f23ee10264540a11e5cea345c984c499a0d16f62baa9e
title: Confirm Your Tax Registration Number
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_setup_confirm_tax_registration.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_setup_confirm_tax_registration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a89d6e743820e2d6b946fa0d250e64913d09a264d30a7aea2ccc7013f859069f
description: After your Amazon Web Services subaccount is created, confirm your company’s tax registration number for the subaccount.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Confirm Your Tax Registration Number

After your Amazon Web Services subaccount is created, confirm your company’s tax registration number for the subaccount.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d167913e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167913e70 ">To turn on Voice:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167913e70 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To view Amazon Web Services documentation, go to [https://docs.aws.amazon.com/](https://docs.aws.amazon.com/). Search for tax registration number.

The steps differ depending on whether your company is located inside or outside the United States.

United States customers:

By default, the billing address is the Salesforce address. For accurate tax calculation, you must [update your billing address in your AWS console](https://help.salesforce.com/s/articleView?id=005108661&language=en_US&type=1). Clicking **Acknowledge** means that you’ve read the tax registration notice.

Non-United States customers:

If you're located outside the US, go to the AWS Tax Settings page (https://console.aws.amazon.com/billing/home?#/tax) and enter your tax registration number. When you’re done, come back to the Amazon Setup page and click **Confirm Settings**. Then click **Acknowledge**.

1. From Setup in Salesforce, enter Amazon Setup in the Quick Find box, then select **Amazon Setup**.
2. In the Register Tax Information section, click **Confirm Settings**.
3. Click **Acknowledge**.
    
    An email notification is sent to the Salesforce admin when Voice is successfully turned on.

Next, create your contact center and add users to it.