---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 064ccf7de4ffd590448849f975f62bc308881e1dfba6673e3eb4f8aa9d27f059
title: Create a Part Return Request From a Claim
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_service_part_return_create_claim.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_service_part_return_create_claim.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62352fb04d8d69eeed1c4dcb8f40c30d95bee3fa6388ceb2be0dbbe6fd798e6d
description: Service teams can create a part return request for one or more products related to a claim. For each part that must be returned, they can specify the dealer details, source and destination locations, and the reason for the return. Each part return request can contain multiple requests for all the parts that must be returned.
products:
  - Manufacturing
release: "264"
---
# Create a Part Return Request From a Claim

Service teams can create a part return request for one or more products related to a claim. For each part that must be returned, they can specify the dealer details, source and destination locations, and the reason for the return. Each part return request can contain multiple requests for all the parts that must be returned.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110987e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110987e77 ">To create a part return request:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110987e77 ">
              <p>Claims Management Foundation</p>
              <p>AND</p>
              <p> Service Part Return Management</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Warranty Lifecycle Management Psl</p>
            </td>

          </tr>
        </tbody>
      </table>

The warranty team receives a reimbursement claim from a distributor and makes a request to return the damaged part for quality checks, refurbishment, or other reasons.

1. From the App Launcher, find and select **Claims**.
2. From the list view, open the claim record for the claim that you want to raise a part return request for.
3. On the claim record, from the Quick Actions menu, click **New Service Part Return**.
4. Enter the return order details for the part that you want to be returned.
    
    If you had selected an account in the work order, the account name is automatically populated.
5. If needed, add the contact related to the account.
6. If needed, select the source and destination locations for the part to be returned.
    
    For example, the source destination can be the distributor’s warehouse, and the destination can be the original equipment manufacturer.
7. Click **Next**.
8. To add the details of the part that has to be returned, click **Add Product**.
9. Select a product.
    
    You can select only a product that’s listed in the claim coverage payment details for that claim.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note Selecting more than five claim, claim coverage, or claim coverage payment detail items can affect system performance.
10. Enter the quantity of the product that must be returned.
    
    The quantity can’t exceed the value specified in the claim coverage payment detail.
11. If needed, select a reason for returning the product.
12. Save and then submit the request.
    
    The return order and return order line item for the claim are automatically created and added to the Details tab. The return order contains the account details, whereas the return order line item contains the product and quantity details.