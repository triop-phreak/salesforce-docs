---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2fa9203ff00ff21e7a11902b4be24754856371d7225f9af032eb9ee2ac4c2085
title: Create a Sales Org (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_sales_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_sales_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45314e0cece1f8495c1c003ea3252a3157f332b5ea5099a85677a53cc4181630
description: Create a sales org to segment data based on your business processes by geography, product division, or account team. Segment configurations by business in one Salesforce org. Manage multiple markets (multi-markets) in one Salesforce org. You can also create multiple sales orgs.
products:
  - Consumer Goods
release: "264"
---
# Create a Sales Org (Enhanced Model)

Create a sales org to segment data based on your business processes by geography, product division, or account team. Segment configurations by business in one Salesforce org. Manage multiple markets (multi-markets) in one Salesforce org. You can also create multiple sales orgs.

### Required Editions

Add sales org values in the sales org and business area picklist value sets.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47955e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e46 ">To create a sales org:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e46 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin </p>
            </td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Sales Organization**, and then click **New**.
2. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47955e91">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47955e94">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d47955e91 d47955e94 ">Identification</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">Name of the sales org.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">Sales Org Value</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">Global sales org value.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">Business Unit</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">Business unit attached to the sales org.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">Currency</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">
                  <p>Currency of the sales org. The options are:</p>
                  <ul>
                    <li>US Dollar</li>
                    <li>Canadian Dollar</li>
                    <li>Yen</li>
                    <li>Pound Sterling</li>
                    <li>Euro</li>
                    <li>Norwegian Krone</li>
                    <li>Swiss Franc</li>
                    <li>Russian currency</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">Default Price List Type </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">
                  <p>Default price list type of the sales org. The options are:</p>
                  <ul>
                    <li>Wholesaler</li>
                    <li>Direct Customers</li>
                    <li>Non-Relevant</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">Default Price Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">
                  <p>Default price type of the sales org. The options are:</p>
                  <ul>
                    <li>Factory</li>
                    <li>Customer</li>
                    <li>Non-Relevant</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">Global Sales Org</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">Determines whether the sales org is global. You can mark only one sales org as
                  global.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d47955e91 d47955e94 ">Address</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">Street</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">Street name and number of the sales org.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">Postbox</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">Postbox location of the sales org.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">No</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">Unique number related to the post office.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">Zip Code</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">Postal code of the sales org.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">State</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">State of the sales org.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">Phone</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">Phone number of the sales org.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">Fax</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">Fax number of the sales org.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">City</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">City of the sales org.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">Country</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">Country of the sales org.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">Email</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">Email of the sales org. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">Distance Unit</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">Unit of measurement of distance.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">Geofence Distance</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">Maximum permissible distance (in kilometers) for geofencing validation at
                  start-of-day, at end-of-day, or during a visit. The default value is 0.5 (500
                  meters).</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d47955e91 d47955e94 ">Description</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">Description Language 1/2/3/4</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">Description of the sales org.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d47955e91 d47955e94 ">Payment Information</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">TIN</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">Tax jurisdiction code.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">Account Number </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">Bank account number of the sales org. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">Bank</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">Name of the bank.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">Bank Code</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">Code of the bank and branch.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">IBAN</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">Country code of the bank.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">BIN</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">Book identification number.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">Legal Information </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">Legal information related to payments.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">SWIFT</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">Unique business identification code assigned to the bank. It’s used to transfer
                  money through methods such as international wire transfers and SEPA payments.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d47955e91 d47955e94 ">Sales Organization Language </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">Language 1/2/3/4</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">Mandatory language and three additional languages configured for the sales
                  org.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d47955e91 d47955e94 ">Settings</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">First Week of Year</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">
                  <p>Identifies the first week of the year. The options are:</p>
                  <ul>
                    <li>Use System</li>
                    <li>First January</li>
                    <li>First Four Days</li>
                    <li>First Full Week</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">First Day of Week</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">Identifies the first day of the week. The options are the days of the week.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">Promotion Aggregation Level</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">
                  <p>Level of product hierarchy at which the key performance indicators of a promotion
                    are aggregated. The options are:</p>
                  <ul>
                    <li>Category</li>
                    <li>Sub Category</li>
                    <li>Brand</li>
                    <li>Flavor</li>
                    <li>Package</li>
                    <li>Product</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d47955e91 d47955e94 ">Pricing Units</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">Weight Unit</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">
                  <p>Unit of measurement of the weight of the product. The options are:</p>
                  <ul>
                    <li>Kg</li>
                    <li>Ton</li>
                    <li>Pound</li>
                    <li>Oz</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e91 ">Volume Unit</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47955e94 ">
                  <p>Unit of measurement of the volume of the product. The options are:</p>
                  <ul>
                    <li>Liter</li>
                    <li>Gallon</li>
                    <li>Cubic Meter</li>
                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
3. Save your changes.

Map relevant users to the sales org for desktop and mobility.

#### See Also

- [Map a Sales Organization to User (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_map_sales_org_user.htm&release=264.0.0&type=5 "Assign users to a sales org so that users can use Consumer Goods Cloud. You can assign a user to multiple sales orgs. A user can actively work in only one session of the default sales org and can work only with the data of the default sales org consistently. For example, a user who’s assigned to a sales org and is setting up a new activity can assign the accounts, products, and questions related to that particular sales org only.")
- [Map a Mobility Sales Organization to a User (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_assigning_a_user_to_a_sales_organization.htm&release=264.0.0&type=5 "Assign users to the relevant mobility sales org so that your users can sync data from the assigned mobility sales org in the Consumer Goods Cloud offline mobile app.")
- [Add Sales Org Picklist Values (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_picklist_sales_org.htm&release=264.0.0&type=5 "To create a sales org, first add values to the sales org picklist. The Sales Organization drop-down list values are retrieved from the predefined picklist values part of the Global Value Set.")
- [Add Business Area Picklist Values (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_picklist_business_area.htm&release=264.0.0&type=5 "To use Retail Execution in the Consumer Goods Offline mobile app, add values to the business area picklist value set.")