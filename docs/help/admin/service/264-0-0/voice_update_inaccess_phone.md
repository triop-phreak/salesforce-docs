---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e370173589e9127bb9694af05a809a9e0cdf0cf97db996d966d273331e8a6bc
title: Update Inaccessible Account Phone Number
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_update_inaccess_phone.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_update_inaccess_phone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7468d2afc4122bc5b375fa1d292ab67fd8c26e520af0cbdbb05e9e05500a4354
description: If the AWS account is inaccessible and you can’t log in, use the Connect APIs to update the primary phone number of the AWS sub-account.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Update Inaccessible Account Phone Number

If the AWS account is inaccessible and you can’t log in, use the Connect APIs to update the primary phone number of the AWS sub-account.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note If you need to update both the primary phone number and root email address associated with your AWS account, make sure to first update the root email address before continuing with these steps.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d94207e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94207e74 ">To reset account phone number: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94207e74 ">
              <p>Customize Application </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Log in as an admin.
2. Use your preferred method to trigger the connect API to update the phone number.
    - Endpoint: `/services/data/{SaleforceAPIVersion}/connect/voice/aws-account/phone-number/reset`. Make sure that the API version is 67.0 or later.
    - Payload: `{"awsAccPhoneNumber":"+1234567890"}`
3. In the request payload, provide the new phone number. For the required format, see [Phone Number Requirements](https://docs.aws.amazon.com/accounts/latest/reference/manage-acct-update-contact-primary.html#manage-acct-update-contact-primary-requirements).
    
    ![API request payload](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_reset_num.png)
    
    Triggering the API sends an email notification about the phone number change request to all the admins of the org.

After updating the phone number, you can use it to log in to the AWS account.