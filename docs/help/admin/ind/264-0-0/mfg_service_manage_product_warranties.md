---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e3590b04ef2c8c4075858ba72cf384e7e0aca702c9a8943027b92a1bccb03d0
title: Create a Warranty Term
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_service_manage_product_warranties.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_service_manage_product_warranties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03a9b9db75525826cd57701c5d025194f66918c0bb8809a92666069b2e2699f6
description: Define warranty terms to specify the eligibility requirements and the entitlements you provide to rectify issues with products. Specify the labor, parts, expenses, and exchange options covered under the warranty term.
products:
  - Manufacturing
release: "264"
---
# Create a Warranty Term

Define warranty terms to specify the eligibility requirements and the entitlements you provide to rectify issues with products. Specify the labor, parts, expenses, and exchange options covered under the warranty term.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36064e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36064e63 ">To create and update Warranty Terms:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36064e63 ">Warranty Lifecycle Management permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Warranty Terms**.
2. Click **New**.
3. Provide values for these fields. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d36064e108-option">Field</th>

            <th style="vertical-align:bottom;text-align:left;" id="d36064e108-desc">Description</th>
          </tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d36064e108-option" id="d36064e121">Warranty Term Name</th>

            <td style="vertical-align:top;" headers="d36064e108-desc d36064e121">The name of the warranty term.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d36064e108-option" id="d36064e130">Active</th>

            <td style="vertical-align:top;" headers="d36064e108-desc d36064e130">Indicates whether the warranty term is active.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d36064e108-option" id="d36064e139">Warranty Duration</th>

            <td style="vertical-align:top;" headers="d36064e108-desc d36064e139">The duration of the warranty offered by this term.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d36064e108-option" id="d36064e148">Effective Start Date</th>

            <td style="vertical-align:top;" headers="d36064e108-desc d36064e148">Date on which the warranty term became available for use.<ul>
                <li>Install Date</li>
                <li>Manufacture Date</li>
                <li>Purchase Date</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d36064e108-option" id="d36064e165">Warranty Unit Of Time</th>

            <td style="vertical-align:top;" headers="d36064e108-desc d36064e165">The unit in which the warranty duration is measured.<ul>
                <li>Days</li>
                <li>Months</li>
                <li>Weeks</li>
                <li>Years</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d36064e108-option" id="d36064e183">Price Book</th>

            <td style="vertical-align:top;" headers="d36064e108-desc d36064e183">The ID of the price book item associated with this warranty term.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d36064e108-option" id="d36064e192">Usage Covered </th>

            <td style="vertical-align:top;" headers="d36064e108-desc d36064e192">The product usage that's covered in the warranty term.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d36064e108-option" id="d36064e201">Usage Covered Unit of Measure</th>

            <td style="vertical-align:top;" headers="d36064e108-desc d36064e201">The unit in which usage is measured.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d36064e108-option" id="d36064e210">Description</th>

            <td style="vertical-align:top;" headers="d36064e108-desc d36064e210">Description of the warranty term.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d36064e108-option" id="d36064e219">Code</th>

            <td style="vertical-align:top;" headers="d36064e108-desc d36064e219">A code or other identifier associated with this warranty term.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d36064e108-option" id="d36064e229">Warranty Type</th>

            <td style="vertical-align:top;" headers="d36064e108-desc d36064e229">The type of warranty.<ul>
                <li>Repair</li>
                <li>Standard</li>
                <li>Supplier</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d36064e108-option" id="d36064e245">Exclusions</th>

            <td style="vertical-align:top;" headers="d36064e108-desc d36064e245">Description of any exclusions.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d36064e108-option" id="d36064e254">Exchange Type</th>

            <td style="vertical-align:top;" headers="d36064e108-desc d36064e254">The type of exchange offered.<ul>
                <li>Advance Exchange</li>
                <li>Loaner</li>
                <li>Return Exchange</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d36064e108-option" id="d36064e270">Transferable</th>

            <td style="vertical-align:top;" headers="d36064e108-desc d36064e270">Indicates whether the warranty term can be transferred to a new owner.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d36064e108-option" id="d36064e279">Labor Covered</th>

            <td style="vertical-align:top;" headers="d36064e108-desc d36064e279">The percentage of labor covered.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d36064e108-option" id="d36064e288">Labor Covered Duration</th>

            <td style="vertical-align:top;" headers="d36064e108-desc d36064e288">The duration for which the labor is covered.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d36064e108-option" id="d36064e298">Parts Covered</th>

            <td style="vertical-align:top;" headers="d36064e108-desc d36064e298">The percentage of parts covered.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d36064e108-option" id="d36064e307">Parts Covered Duration</th>

            <td style="vertical-align:top;" headers="d36064e108-desc d36064e307">The duration for which parts are covered.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d36064e108-option" id="d36064e316">Expenses Covered</th>

            <td style="vertical-align:top;" headers="d36064e108-desc d36064e316">The percentage of expenses covered.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d36064e108-option" id="d36064e325">Expenses Covered Duration</th>

            <td style="vertical-align:top;" headers="d36064e108-desc d36064e325">The duration for which expenses are covered.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d36064e108-option" id="d36064e334">Labor Covered Unit of Time</th>

            <td style="vertical-align:top;" headers="d36064e108-desc d36064e334">The unit in which labor covered duration is measured.<ul>
                <li>Days</li>
                <li>Months</li>
                <li>Weeks</li>
                <li>Years</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d36064e108-option" id="d36064e352">Parts Covered Unit of Time</th>

            <td style="vertical-align:top;" headers="d36064e108-desc d36064e352">The unit in which parts covered duration is measured.<ul>
                <li>Days</li>
                <li>Months</li>
                <li>Weeks</li>
                <li>Years</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d36064e108-option" id="d36064e371">Expenses Covered Unit of Time</th>

            <td style="vertical-align:top;" headers="d36064e108-desc d36064e371">The unit in which expenses covered duration is measured.<ul>
                <li>Days</li>
                <li>Months</li>
                <li>Weeks</li>
                <li>Years</li>
              </ul>
            </td>

          </tr>
        </tbody></table>
4. Save your work.
    
    ![Define warranty term](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/238_mfg_warranty_term.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example

The warranty manager at Thomas Railways Equipment, Inc., a manufacturer, defines a warranty term to cover their Pneumatic Drill product. She specifies the following details:

- Warranty Term Name: Pneumatic Drill Standard Warranty
- Active: True
- Warranty Duration: 12
- Effective Start Date: Install Date
- Warranty Unit of Time: Months
- Price Book: Generators Price Book
- Usage Covered: 2000
- Usage Covered Unit of Measure: Hours
- Warranty Type: Standard
- Exchange Type: Return Exchange
- Transferable: True
- Labor Covered: 70%
- Labor Covered Duration: 24
- Labor Covered Unit of Time: Months
- Expenses Covered: 50%