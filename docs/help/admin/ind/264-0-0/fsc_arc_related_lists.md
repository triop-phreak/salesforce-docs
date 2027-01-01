---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d9a77b469dec8cc2d7f18c2dfbbc53477c66f2cfd79f23b5ef8eb85f372f750
title: View and Manage Related Lists with ARC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_arc_related_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_arc_related_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66f9ecf00faec15ff5f467c62f818ecdcf6db50546c7ffbf504999d350aa9b45
description: Help users manage related records in Actionable Relationship Center (ARC) by configuring the related lists that they see.
products:
  - Financial Services
release: "264"
---
# View and Manage Related Lists with ARC

Help users manage related records in Actionable Relationship Center (ARC) by configuring the related lists that they see.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

ARC displays up to 10 related lists that have a configured compact layout. The related lists appear after the Financial Services Cloud junction objects in a collapsed state.

Edit the page layout for an object to control which related lists are visible in ARC. ARC displays related lists in the same order they’re shown in the page layout defined for the associated object. The following table describes the related lists shown for each object that are supported in ARC.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Related Lists Supported in ARC">
        <caption>Related Lists Supported in ARC</caption>
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d273365e84">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d273365e87">Allowed Related Lists</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d273365e84 ">Account (Person, Group, and Business combined)</td>

            <td data-label="Allowed Related Lists" class="slds-cell-wrap" style="vertical-align:top;" headers="d273365e87 ">
              <ul>
                <li>Household Financial Accounts</li>

                <li>Household Financial Goals</li>

                <li>Household Opportunities</li>

                <li>Household Referrals</li>

                <li>Financial Account Primary Owner</li>

                <li>Client Financial Goals</li>

                <li>Household Assets and Liabilities</li>

                <li>Client Assets and Liabilities</li>

                <li>Related Leads</li>

                <li>Opportunities</li>

                <li>Cases</li>

                <li>Custom objects</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d273365e84 ">Contact</td>

            <td data-label="Allowed Related Lists" class="slds-cell-wrap" style="vertical-align:top;" headers="d273365e87 ">
              <ul>
                <li>Opportunities</li>

                <li>Cases</li>

                <li>Related Accounts (Shows Account Contact Relationship with fields)</li>

                <li>Notes and Attachments</li>

                <li>Custom objects</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d273365e84 ">Lead and Referral</td>

            <td data-label="Allowed Related Lists" class="slds-cell-wrap" style="vertical-align:top;" headers="d273365e87 ">
              <ul>
                <li>Notes and Attachments</li>

                <li>HTML Email Status</li>

                <li>Custom objects</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d273365e84 ">Opportunity </td>

            <td data-label="Allowed Related Lists" class="slds-cell-wrap" style="vertical-align:top;" headers="d273365e87 ">
              <ul>
                <li>Products (OpportunityLineItem)</li>

                <li>Notes and Attachments</li>

                <li>Partners</li>

                <li>Residential Loan Applications</li>

                <li>Insurance Policies</li>

                <li>Custom objects</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d273365e84 ">Financial Account</td>

            <td data-label="Allowed Related Lists" class="slds-cell-wrap" style="vertical-align:top;" headers="d273365e87 ">
              <ul>
                <li>Opportunities</li>

                <li>Financial Holdings</li>

                <li>Financial Account Transactions</li>

                <li>Approval History</li>

                <li>Cases</li>

                <li>Custom objects</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d273365e84 ">Financial Goal</td>

            <td data-label="Allowed Related Lists" class="slds-cell-wrap" style="vertical-align:top;" headers="d273365e87 ">
              <ul>
                <li>Approval History</li>

                <li>Custom objects</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d273365e84 ">Product</td>

            <td data-label="Allowed Related Lists" class="slds-cell-wrap" style="vertical-align:top;" headers="d273365e87 ">
              <ul>
                <li>Financial Account products</li>

                <li>Price Books</li>

                <li>Assets</li>

                <li>Cases</li>

                <li>Custom objects</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d273365e84 ">Case</td>

            <td data-label="Allowed Related Lists" class="slds-cell-wrap" style="vertical-align:top;" headers="d273365e87 ">
              <ul>
                <li>Case History</li>

                <li>Work Orders</li>

                <li>Team Members</li>

                <li>Custom objects</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d273365e84 ">Asset and Liability</td>

            <td data-label="Allowed Related Lists" class="slds-cell-wrap" style="vertical-align:top;" headers="d273365e87 ">
              <ul>
                <li>Assets and Liabilities History</li>

                <li>Approval History</li>

                <li>Notes and Attachments</li>

                <li>Custom objects</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d273365e84 ">Financial Holding</td>

            <td data-label="Allowed Related Lists" class="slds-cell-wrap" style="vertical-align:top;" headers="d273365e87 ">
              <ul>
                <li>Approval History</li>

                <li>Notes and Attachments</li>

                <li>Custom objects</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>