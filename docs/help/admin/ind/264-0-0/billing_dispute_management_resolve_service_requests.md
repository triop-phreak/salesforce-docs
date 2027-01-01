---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 761008acf6394bbc127c2ff9dc897720d202d09722d12290313cf63059ead69a
title: Resolve Billing Service Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_dispute_management_resolve_service_requests.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_dispute_management_resolve_service_requests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9a0c96d6ab5153b68e0238871f869dfe223494197031a569f7d11b98050a1f7
description: When customers or service reps raise billing service requests or inquiries , Billing creates corresponding cases that are resolved by using the automated resolution actions. For specific service requests such as suspending billing, extending invoice due date, updating billing contact details, or correcting invoice charges, Billing automatically initiates the appropriate resolution associated with the service request. However, for any other billing inquiries that don’t have automated resolution, resolve the cases manually based on the business need and requirements.
products:
  - Revenue Cloud
release: "264"
---
# Resolve Billing Service Requests

When customers or service reps raise billing service requests or inquiries , Billing creates corresponding cases that are resolved by using the automated resolution actions. For specific service requests such as suspending billing, extending invoice due date, updating billing contact details, or correcting invoice charges, Billing automatically initiates the appropriate resolution associated with the service request. However, for any other billing inquiries that don’t have automated resolution, resolve the cases manually based on the business need and requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d195077e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d195077e77 ">To resolve service requests:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d195077e77 ">
              <ul>
                <li>Billing Customer Service User permission set</li>

                <li>Unified Catalog Admin permission set</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. To resolve a case, open the case record on the Cases page.
    
    If you have the case number, you can search the list of open cases for the specific case record. You can also view recent cases for the account on the Recent Billing Cases section to check whether similar cases were raised in the past and gather any historical information.
2. On the Billing Request tab, review the case details and any supporting documents or linked invoices.
3. Click **Resolve Case**, and then select the appropriate action based on the type of your request.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.557046979865774%">
              <col style="width:66.44295302013423%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195077e145">CASE REQUEST TYPE</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195077e148">RESOLUTION ACTION</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="CASE REQUEST TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d195077e145 ">Request to suspend billing</td>

                <td data-label="RESOLUTION ACTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d195077e148 ">
                  <ul>
                    <li>Review the suspension and resumption dates, and revise as required, based on your
                      company policies, if any.</li>

                    <li>Click <strong class="uicontrol">Suspend Billing</strong> and then
                      <strong class="uicontrol">Finish</strong>.
                    </li>

                  </ul>
                  <p style="margin-bottom:0;">Billing updates the invoice with the revised suspension and resumption dates, and the
                    case is closed.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="CASE REQUEST TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d195077e145 ">Request to update bill-to contact</td>

                <td data-label="RESOLUTION ACTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d195077e148 ">
                  <ul>
                    <li>Review the revised bill-to contact and set it as default, if necessary.</li>

                    <li>Click <strong class="uicontrol">Update Bill-to Contact</strong> and then
                      <strong class="uicontrol">Finish</strong>.
                    </li>

                  </ul>
                  <p style="margin-bottom:0;">Billing updates the billing contact details and the case is closed.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="CASE REQUEST TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d195077e145 ">Request to extend the invoice due date</td>

                <td data-label="RESOLUTION ACTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d195077e148 ">
                  <ul>
                    <li>Review the current due date and set a revised due date based on your company
                      policies, if any.</li>

                    <li>Click <strong class="uicontrol">Extend Due Date</strong>, and then
                      <strong class="uicontrol">Finish</strong>.
                    </li>

                  </ul>
                  <p style="margin-bottom:0;">Billing updates the invoice with the new due date and the case is closed.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="CASE REQUEST TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d195077e145 ">Request to correct invoice charge dispute</td>

                <td data-label="RESOLUTION ACTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d195077e148 ">
                  <ul>
                    <li>Review the disputed invoice lines in the invoice.</li>

                    <li>Edit the approved amounts for one or more invoice lines by updating the dispute
                      record, and save your changes.</li>

                    <li>Select one or more dispute lines that you want to approve to issue a credit
                      memo.</li>

                    <li>Click <strong class="uicontrol">Next</strong> to submit the approved invoice lines for credit
                      memo application, and then click <strong class="uicontrol">Finish</strong>.</li>

                  </ul>
                  <p style="margin-bottom:0;">Billing generates a credit memo in Posted status and the case is closed.</p>
                </td>

              </tr>
            </tbody>
          </table>
    
    Your customer can also view the updated case status on the Cases tab of the self-service Billing portal.
4. If necessary, you can change the status or priority of the case in the Additional Information section.

You can also use [Billing Employee Assistance Agent](https://help.salesforce.com/s/articleView?id=ind.billing_agentforce_billing_agent.htm&language=en_US) to understand invoice charges and retrieve billing information.