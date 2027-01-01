---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59824457d8d4a5e6f5adc7dec19d04a41cba1a7cdead80f86572730841cfbace
title: Convert a Sample Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sm_add_the_convert_a_sample_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sm_add_the_convert_a_sample_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e397ea779926100a5b8daeb0a77a7d22e3aad0527fd3af13bb3c72ae4398a66
description: Generate a sample order directly from an approved sample request record.
products:
  - Manufacturing
release: "264"
---
# Convert a Sample Request

Generate a sample order directly from an approved sample request record.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d81639e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81639e69 ">To convert sample requests to orders: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81639e69 ">Manufacturing Sample Management User</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, select **Sample Requests**.
2. Open a Sample Request record that is ready for conversion.
3. Click the **Convert Sample Request to Order** action button.
    
    The Convert Sample Request to Order page opens.
4. Provide values for these fields. The system uses Context Service to map these values into the backend Order and Order Product entities.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Field</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Values</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Name</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">A unique name for the new Order. By default, the name of the Sample Request
                  is populated.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Price Book</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p>Select a Price Book to validate the items being fulfilled. </p>
                  <p dir="ltr">If
                    a Price Book is already associated with the Sample Request, the field is
                    pre-populated and will be hidden.</p>
                  <p style="margin-bottom:0;" dir="ltr">Only sample items associated
                    with this specific Price Book will be converted for order fulfillment. Items
                    missing an entry in the selected Price Book are filtered out.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Contract</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">(Optional) Select an active Contract to associate with the Order to apply
                  negotiated terms or discounts.</td>

              </tr>
            </tbody>
          </table>
5. Click **Next**. A progress indicator appears while the system maps the data using Context Service.
6. Click **Finish**.

The system generates the Sample Order record and maintains a persistent link to the originating Sample Request using a junction entity. When the conversion is complete:

- Account info, contacts, and shipping/billing addresses are automatically mapped.
- Order Line Items are created using the price from the associated Price Book. You can manually adjust these prices if the sample is provided at a discounted or zero cost.
- The newly created Order defaults to an initial status, such as Draft or Pending Fulfillment. This allows for a final review of quantities and addresses before the order is "Activated" and pushed to your fulfillment or ERP system.
- The system establishes a relationship by populating the Sample Request lookup field on the Order record, ensuring full traceability for ROI tracking.

- **[Initiate Sample Requests from Campaigns](https://help.salesforce.com/s/articleView?id=ind.mfg_sm_initiate_sample_requests_from_campaigns.htm&release=264.0.0&type=5)**  
    To measure the effectiveness of marketing initiatives, you can initiate a sample request directly from a Campaign record. This allows organizations to track the Campaign-to-Sample-to-Fulfillment rate, providing clear visibility into the ROI of sampling programs.