---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 812c06dab1f997ac89eeaa87178f99d69e01bf30529a153868773895fa5c23ca
title: Create a Sample Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sample_management_create_a_sample_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sample_management_create_a_sample_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ddd26b178175bded943bc4152398404b152658c53baa1f6be65cc80fc0840991
description: Create a sample request with all the required details.
products:
  - Manufacturing
release: "264"
---
# Create a Sample Request

Create a sample request with all the required details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
                Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18418e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e69 ">To create a sample request:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e69 ">Manufacturing Sample Management User</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, select Sample Requests, and click New.
    
    The New Sample Request page appears.
2. Provide values for these fields.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18418e119">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18418e122">Values</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e119 "> Name </td>

                <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e122 "> A unique name for the sample request. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e119 ">Owner Name </td>

                <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e122 ">Auto-populated based on the logged-in user. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e119 ">Requested Date </td>

                <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e122 ">The date on which the sample request is created. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e119 ">Status </td>

                <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e122 ">Status of the request. Available values are predefined. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e119 ">Account </td>

                <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e122 ">The account associated with the sample request. Auto-populated when the
                  sample request is created from a record page. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e119 ">Contact </td>

                <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e122 ">The account contact for the request. Auto-populated when the sample request
                  is created from a record page. The selected contact must be related to the
                  Account selected on this sample request; otherwise, the system displays an
                  error.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e119 ">Sales Representative </td>

                <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e122 ">Sales representatives associated with this sample request. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e119 ">Usage Type </td>

                <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e122 ">The intended usage of the requested samples. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e119 ">Price Book </td>

                <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e122 ">
                  <p>The price book that's used for pricing the samples in the request. </p>
                  <p style="margin-bottom:0;">Price
                    book is optional for sample request. If the request is for a free sample leave
                    this field blank. To associate some cost related to the sample, choose the
                    relevant price book. Sales price will be populated from list price
                    corresponding to price book and sample product </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e119 ">Stage </td>

                <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e122 ">The stage of the sample request based on user-defined statuses. See Field
                  Customization for Sample Management </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e119 ">Opportunity </td>

                <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e122 ">The related opportunity. Auto-populated when the sample request is created
                  from an Opportunity record. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e119 ">Lead </td>

                <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e122 ">The related lead. Auto-populated when the sample request is created from a
                  Lead record. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e119 ">Visit </td>

                <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e122 ">The related visit. Auto-populated when the sample request is created from a
                  Visit record. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e119 ">Purpose </td>

                <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e122 ">The business purpose of the sample request. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e119 ">Additional Information</td>

                <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e122 ">Any additional details related to the sample request or customer feedback,
                  such as a summary of the customer’s evaluation, their intent to purchase, and
                  other relevant notes. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e119 "> Delivery Method </td>

                <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e122 ">The method used to deliver the samples. Options are user defined. See Field
                  Customization for Sample Management </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e119 ">Expected Delivery Date </td>

                <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e122 ">The expected delivery date for the samples. If provided, this date must be
                  chronologically after the Requested Date.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e119 ">Shipping Address </td>

                <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e122 ">The address where the samples will be shipped. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e119 ">Billing Address</td>

                <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d18418e122 ">The billing address associated with the request.</td>

              </tr>
            </tbody>
          </table>
    
    The Shipping Address and Billing Address fields on a Sample Request do not automatically populate with the associated Account's address. You must manually enter the address details into both fields. Both fields are editable. If the addresses are identical, copy the address into both fields manually.
3. Click **Save** to create the sample request.
    
    ![Sample Request](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_sample%20request_1.jpg)
    
    To create a Sample Request from an existing record page, open the related list on the record page and click **Create Sample Request**. The New Sample Request page opens with the record-based details prepopulated.
    
    For example, to create a request from an Opportunity, navigate to the related list on the Opportunity record and click **Create Sample Request**.

![Create Sample Request from Opportunity](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_samplerequest_from_opportunities.jpg)

The system automatically links the Opportunity ID to the Sample Request for ROI tracking.

After creating the Sample Request also, you can link it to an Opportunity, Lead, Sales Agreement or Visit, if the relationship is not already mapped.