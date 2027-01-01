---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04bc6ca840bafbf574d93a0006831b928bb04d1e8cc304420d195137b9939d3a
title: Start a Service for Energy & Utilities Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_start_a_service_for_energyutilities_customers_286952.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_start_a_service_for_energyutilities_customers_286952.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c2344a3deb43a9f246ed076dcbc9ff7f9147c6d7b4b34880c6e669048f5a17a
description: Start services for your Energy & Utilities customers, including new and existing customers, and start services when customers change to a new premises.
products:
  - Energy and Utilities
release: "264"
---
# Start a Service for Energy & Utilities Customers

Start services for your Energy & Utilities customers, including new and existing customers, and start services when customers change to a new premises.

You can start a service for a customer in any one of these scenarios:

- A new customer moves into a property where the utility provides services.
- The existing customer adds another property or service to their existing account.
- The existing customer moves from one property to another.

In general, each of these scenarios require that you:

1. Capture the account details. Depending upon the customer type and requirement, you may also need to create a new account or sub-account.
2. Select a premises.
3. Select the service type to be started.
4. Start the service.

Now let's look at each of these scenarios in detail.

## Start a Service for a New Energy & Utilities Customer

In this scenario, a new customer moves into a premises where the utility provides services. As part of the start service process, you must first set up a new contact and customer account followed by premises and services details.

1. Use the Identity Verification feature to verify the identity of the caller and launch the customer's accounts page.
2. On the customer accounts page, select **Start Service** from the Actions menu.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)
    
    Note The error "No service points can be located" may be displayed if the "Start Service" Omniscript is missing "Inventory Item" record.
3. On the page, enter the required information:
    
    - Enter the customer details :
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Customer Information">
                    <colgroup>
                      <col style="width:50%">
                      <col style="width:50%">
                    </colgroup>
                    <thead class="slds-text-title_caps ">
                      <tr class="">
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56503e173">
                          <p style="margin-bottom:0;">Fields</p>
                        </th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56503e179">
                          <p style="margin-bottom:0;">Description</p>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr class="">
                        <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e173 ">
                          <p style="margin-bottom:0;">What type of Account are you moving?</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e179 ">
                          <p style="margin-bottom:0;">Select <strong class="uicontrol">Consumer</strong> or
                            <strong class="uicontrol">Business</strong>.
                          </p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e173 ">
                          <p style="margin-bottom:0;">Is this a New Customer?</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e179 ">
                          <p style="margin-bottom:0;">Select <strong class="uicontrol">No</strong>.</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e173 ">
                          <p style="margin-bottom:0;">Does the customer need a New Account?</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e179 ">
                          <p style="margin-bottom:0;">Select <strong class="uicontrol">Yes</strong>.</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e173 ">
                          <p style="margin-bottom:0;">Account Name</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e179 ">
                          <p>Enter the name of the account.</p>
                          <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                            <div class="slds-media slds-media_responsive">
                              <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png" alt="Note"></span></div>
                              <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="energy_t_start_a_service_for_a_new_energyutilities_customer_286975__note_b6a937d3f58311882c57e1b4633bd002"><a name="energy_t_start_a_service_for_a_new_energyutilities_customer_286975__note_b6a937d3f58311882c57e1b4633bd002"><!-- --></a><span class="slds-text-title_caps">Note</span>
                                <p>This field is applicable only for the
                                  <strong class="uicontrol">Business </strong>account type.
                                </p>
                              </div>
                            </div>
                          </div>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e173 ">
                          <p style="margin-bottom:0;">Move-in Date</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e179 ">
                          <p style="margin-bottom:0;">Enter the date when the customer moves into the new
                            premises.</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d56503e173 d56503e179 ">
                          <p style="margin-bottom:0;">Optional</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e173 ">
                          <p style="margin-bottom:0;">(Optional )Search Parent Account</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e179 ">
                          <p>Type in the first few letters of the account name
                            which you want to enter. Select from the displayed
                            list.</p>
                          <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                            <div class="slds-media slds-media_responsive">
                              <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png" alt="Note"></span></div>
                              <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="energy_t_start_a_service_for_a_new_energyutilities_customer_286975__guid-c35c9f88-bcd3-406c-8899-bb8ae97cfa20"><a name="energy_t_start_a_service_for_a_new_energyutilities_customer_286975__guid-c35c9f88-bcd3-406c-8899-bb8ae97cfa20"><!-- --></a><span class="slds-text-title_caps">Note</span>
                                <p>This field is applicable only for the
                                  <strong class="uicontrol">Business </strong>account type.
                                </p>
                              </div>
                            </div>
                          </div>
                        </td>

                      </tr>
                    </tbody>
                  </table>
    - Enter the New Customer Details:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Add Consumer Account Fields">
                    <colgroup>
                      <col style="width:50%">
                      <col style="width:50%">
                    </colgroup>
                    <thead class="slds-text-title_caps " id="energy_t_start_a_service_for_a_new_energyutilities_customer_286975__uuid-0c812054-0075-d68d-fd64-a0f412d43b46_thead-idm2656437233245590">
                      <tr class="">
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56503e343">
                          <p style="margin-bottom:0;">Field Name</p>
                        </th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56503e349">
                          <p style="margin-bottom:0;">Description</p>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr class="">
                        <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d56503e343 d56503e349 ">
                          <p style="margin-bottom:0;">Required
                            Fields</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e343 ">
                          <p style="margin-bottom:0;">First Name and Last Name</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e349 ">
                          <p style="margin-bottom:0;">Enter the first and last name of the
                            customer.</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e343 ">
                          <p style="margin-bottom:0;">Email</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e349 ">
                          <p style="margin-bottom:0;">Enter the email address.</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e343 ">
                          <p style="margin-bottom:0;">Phone Number</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e349 ">
                          <p style="margin-bottom:0;">Enter the phone number.</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e343 ">
                          <p style="margin-bottom:0;">Date of Birth</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e349 ">
                          <p style="margin-bottom:0;">Enter the date of birth of the customer.</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e343 ">
                          <p style="margin-bottom:0;">Identification Type</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e349 ">
                          <p>Select the type of identification provided by the
                            customer:</p>
                          <ul>
                            <li>
                              <p>Driver's License</p>
                            </li>

                            <li>
                              <p>SSN</p>
                            </li>

                            <li>
                              <p>Tax ID</p>
                            </li>

                          </ul>
                          <p style="margin-bottom:0;">Enter the details of the identification,
                            depending on the choice above.</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d56503e343 d56503e349 ">
                          <p style="margin-bottom:0;">Optional
                            Fields</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e343 ">
                          <p style="margin-bottom:0;">Customer Class</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e349 ">
                          <p>Select the class to which the customer belongs:</p>
                          <ul>
                            <li>
                              <p>Residential</p>
                            </li>

                            <li>
                              <p>SMB</p>
                            </li>

                            <li>
                              <p>C&amp;I</p>
                            </li>

                          </ul>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e343 ">
                          <p style="margin-bottom:0;">Industry</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e349 ">
                          <p style="margin-bottom:0;">Specify the primary business of the account. Select an
                            appropriate industry type from the picklist.</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e343 ">
                          <p style="margin-bottom:0;">Website</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e349 ">
                          <p style="margin-bottom:0;">Enter the customer website URL.</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e343 ">
                          <p style="margin-bottom:0;">Description</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e349 ">
                          <p style="margin-bottom:0;">Provide a brief description of the
                            customer.</p>
                        </td>

                      </tr>
                    </tbody>
                  </table>
    - (Optional) Enter the Billing Details:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Billing Details Field">
                    <colgroup>
                      <col>
                      <col>
                    </colgroup>
                    <thead class="slds-text-title_caps " id="energy_t_start_a_service_for_a_new_energyutilities_customer_286975__uuid-be2f04cb-5a64-9743-1a33-34962fad5856_thead-idm2656436922392894">
                      <tr class="">
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56503e580">
                          <p style="margin-bottom:0;">Field Name</p>
                        </th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56503e586">
                          <p style="margin-bottom:0;">Description</p>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr class="">
                        <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e580 ">
                          <p style="margin-bottom:0;">Bill Cycle</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e586 ">
                          <p style="margin-bottom:0;">Specify if the billing cycle is monthly, bimonthly, or
                            quarterly.</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e580 ">
                          <p style="margin-bottom:0;">Delivery Method</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e586 ">
                          <p style="margin-bottom:0;">Select from Paper Billing, Electronic Statements
                            Online, or Email.</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e580 ">
                          <p style="margin-bottom:0;">Billing Format</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e586 ">
                          <p style="margin-bottom:0;">Ask the customer if he wants a Detailed Bill or just a
                            Summary. Select the appropriate option.</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e580 ">
                          <p style="margin-bottom:0;">Email Address</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e586 ">
                          <p style="margin-bottom:0;">Specify the email address to which the customer wants
                            the electronic billing statement to be sent.</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e580 ">
                          <p style="margin-bottom:0;">Billing Address Fields</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e586 ">
                          <p style="margin-bottom:0;">Provide a complete billing address against which the
                            bill will be generated and mailed.</p>
                        </td>

                      </tr>
                    </tbody>
                  </table>
    - (Optional) Enter the Tax Details:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Tax Details fields">
                    <colgroup>
                      <col>
                      <col>
                    </colgroup>
                    <thead class="slds-text-title_caps ">
                      <tr class="">
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56503e693">
                          <p style="margin-bottom:0;">Fields</p>
                        </th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56503e699">
                          <p style="margin-bottom:0;">Description</p>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr class="">
                        <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e693 ">
                          <p style="margin-bottom:0;">Tax Id</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e699 ">
                          <p style="margin-bottom:0;">Enter the customer's Tax Id.</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e693 ">
                          <p style="margin-bottom:0;">Tax Exemption</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e699 ">
                          <p style="margin-bottom:0;">Specify if the customer is exempted from tax or
                            not.</p>
                        </td>

                      </tr>
                    </tbody>
                  </table>
4. Click **Next**.
5. On the Premises Selection page, type in the first few letters of the service location and select premises from the displayed list. Click **Next**.
6. On the Type of Service page, select the **Product Type** for at least one of the listed services. Click **Next**.
7. On the Notification Preferences page, enter the customer preference for the following fields:
    
    - Billing Notifications
    - Payment Notifications
    - Outage Notifications
    - Offer and Promotions
    - Work Order Notifications
    - (Optional) Do Not Contact Time
    - Account Payment Type - Select Prepaid or Postpaid.
    - Auto Pay
8. Click **Next**.
9. Confirm the Move-In request.
10. Click **Next**.
11. Click **Finish**.

The new customer account is created and the customer is assigned a new utility service.

## Start a Service for an Existing Energy & Utilities Customer

In this scenario, an existing Energy and Utilities customer adds a service to a new premise. For example, a customer already has electricity and wants to add gas service. Another example is when a customer has additional premises and they want to add an electricity service. They also want both premises to be attached to the same account.

As part of this process, capture the details of the new services to be supplied along with the start date. You also need to create new assets and select the service points to start service for the new assets. This information is then synced with the backend billing system to create a new contract account.

1. Use the Identity Verification feature to verify the identity of the caller and launch the customer's accounts page.
2. On the customer accounts page, select **Start Service** from the Actions menu.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)
    
    Note The error "No service points can be located" may be displayed if the "Start Service" Omniscript is missing "Inventory Item" record.
3. On the Customer and Accounts Details page, enter the required information:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Customer Information">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56503e955">
                      <p style="margin-bottom:0;">Fields</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56503e961">
                      <p style="margin-bottom:0;">Description</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e955 ">
                      <p style="margin-bottom:0;">What type of Account are you moving?</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e961 ">
                      <p style="margin-bottom:0;">Select <strong class="uicontrol">Consumer</strong> or
                        <strong class="uicontrol">Business</strong>.
                      </p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e955 ">
                      <p style="margin-bottom:0;">Is this a New Customer?</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e961 ">
                      <p style="margin-bottom:0;">Select <strong class="uicontrol">No</strong>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e955 ">
                      <p style="margin-bottom:0;">Does the customer need a New Account?</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e961 ">
                      <p style="margin-bottom:0;">Select <strong class="uicontrol">No</strong>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e955 ">
                      <p style="margin-bottom:0;">Search a Customer</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e961 ">
                      <p style="margin-bottom:0;">Type in the first few letters of the customer which you
                        want to move-in to a new premises. Select from the list
                        displayed.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e955 ">
                      <p style="margin-bottom:0;">Search Existing Account</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e961 ">
                      <p style="margin-bottom:0;">Type in the first few letters of an existing account that
                        you want to link to the move-in. Select from the list
                        displayed.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e955 ">
                      <p style="margin-bottom:0;">Move-in Date</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e961 ">
                      <p style="margin-bottom:0;">Enter the date when the customer moves into the new
                        premises.</p>
                    </td>

                  </tr>
                </tbody>
              </table>
4. Click **Next**.
5. On the Premises Selection page, enter the following information:
    
    - Based on the customer input, select yes or no for the **Do you want to add new Premises to the existing Account?**
    - If you select **Yes**, specify the Service Location which the customer wants to add to the account. Type in the first few letters of the premises name, and select from the list displays.
    - If you select **No**, select the Premises Address from the list displayed where you want to move-in a new service.
6. Click **Next**.
7. On the Type of Service page, select the **Product** for at least one listed service points and their corresponding service type.
8. Click **Next** and confirm the request.
9. Click **Next** and then click **Finish**.

The existing customer is assigned new premises and corresponding utility service.

## Move-out and Start a Service for an Existing Energy & Utilities Customer from One Premises to Another

As part of starting the service for an existing customer moving to a new premises, the first step is to stop the service at the old premises.

For more information, see [Stop a Service for Energy & Utilities Customers](https://help.salesforce.com/s/articleView?id=ind.energy_t_stop_a_service_for_energyutilities_customers_287521.htm&release=264.0.0&type=5 "Stopping a service for your Energy & Utilities customers is a complex process. You must update multiple systems, inform external partners about the updates, and create and maintain commercial records.").

Before You Begin

- Ensure you first [Stop a Service for Energy & Utilities Customers](https://help.salesforce.com/s/articleView?id=ind.energy_t_stop_a_service_for_energyutilities_customers_287521.htm&release=264.0.0&type=5 "Stopping a service for your Energy & Utilities customers is a complex process. You must update multiple systems, inform external partners about the updates, and create and maintain commercial records.") the existing customer from the old premises.

After the move-out is complete, you can start the move-in process by capturing the details of the new premises, services to be supplied, and move-in date. Set up a new account with the consumer or business account as its parent and link the new premises to the customer. You also need to create new assets for each service point. This information is then synced with the backend billing system to create a new contract account.

To start service for the customer:

1. Use the Identity Verification feature to verify the identity of the caller and launch the customer's accounts page.
2. On the customer accounts page, select **Start Service** from the Actions menu.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)
    
    Note The error "No service points can be located" may be displayed if the "Start Service" Omniscript is missing "Inventory Item" record.
3. On the Customer and Accounts Details page, enter the required information:
    
    - Enter the customer information :
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Customer Information">
                    <colgroup>
                      <col>
                      <col>
                    </colgroup>
                    <thead class="slds-text-title_caps ">
                      <tr class="">
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56503e1288">
                          <p style="margin-bottom:0;">Fields</p>
                        </th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56503e1294">
                          <p style="margin-bottom:0;">Description</p>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr class="">
                        <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e1288 ">
                          <p style="margin-bottom:0;">What type of Account are you moving?</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e1294 ">
                          <p style="margin-bottom:0;">Select between <strong class="uicontrol">Consumer</strong> or
                            <strong class="uicontrol">Business</strong>.
                          </p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e1288 ">
                          <p style="margin-bottom:0;">Is this a New Customer?</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e1294 ">
                          <p style="margin-bottom:0;">Select <strong class="uicontrol">No</strong>.</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e1288 ">
                          <p style="margin-bottom:0;">Does the customer need a New Account?</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e1294 ">
                          <p style="margin-bottom:0;">Select <strong class="uicontrol">Yes</strong>.</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e1288 ">
                          <p style="margin-bottom:0;">Account Name</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e1294 ">
                          <p>Enter the name of the account.</p>
                          <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                            <div class="slds-media slds-media_responsive">
                              <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png" alt="Note"></span></div>
                              <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="energy_t_move_out_and_start_a_service_for_an_existing_energyutilitiescustomer_from_one_premises_to_another_287329__note_b6a937d3f58311882c57e1b4633bd002"><a name="energy_t_move_out_and_start_a_service_for_an_existing_energyutilitiescustomer_from_one_premises_to_another_287329__note_b6a937d3f58311882c57e1b4633bd002"><!-- --></a><span class="slds-text-title_caps">Note</span>
                                <p>This field is applicable only for the
                                  <strong class="uicontrol">Business </strong>account type.
                                </p>
                              </div>
                            </div>
                          </div>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e1288 ">
                          <p style="margin-bottom:0;">(Optional )Search Parent Account</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e1294 ">
                          <p>Type in the first few letters of the account name
                            which you want to enter. Select from the displayed
                            list.</p>
                          <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                            <div class="slds-media slds-media_responsive">
                              <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png" alt="Note"></span></div>
                              <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="energy_t_move_out_and_start_a_service_for_an_existing_energyutilitiescustomer_from_one_premises_to_another_287329__guid-d35612a4-260b-47a2-87bf-d3641e8c4ad3"><a name="energy_t_move_out_and_start_a_service_for_an_existing_energyutilitiescustomer_from_one_premises_to_another_287329__guid-d35612a4-260b-47a2-87bf-d3641e8c4ad3"><!-- --></a><span class="slds-text-title_caps">Note</span>
                                <p>This field is applicable only for the
                                  <strong class="uicontrol">Business </strong>account type.
                                </p>
                              </div>
                            </div>
                          </div>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e1288 ">
                          <p style="margin-bottom:0;">Search a Customer</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e1294 ">
                          <p style="margin-bottom:0;">Type in the first few letters of the customer name
                            which you want to move-in to the new premises.</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e1288 ">
                          <p style="margin-bottom:0;">Move-in Date</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e1294 ">
                          <p style="margin-bottom:0;">Enter the date when the customer moves into the new
                            premises.</p>
                        </td>

                      </tr>
                    </tbody>
                  </table>
    - (Optional) Enter the Billing Details:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Billing Details Field">
                    <colgroup>
                      <col>
                      <col>
                    </colgroup>
                    <thead class="slds-text-title_caps " id="energy_t_move_out_and_start_a_service_for_an_existing_energyutilitiescustomer_from_one_premises_to_another_287329__uuid-3f517c1d-e785-333b-90c1-7dfb08f3d2e9_thead-idm2656437238108610">
                      <tr class="">
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56503e1462">
                          <p style="margin-bottom:0;">Field Name</p>
                        </th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56503e1468">
                          <p style="margin-bottom:0;">Description</p>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr class="">
                        <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e1462 ">
                          <p style="margin-bottom:0;">Bill Cycle</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e1468 ">
                          <p style="margin-bottom:0;">Specify if the billing cycle is monthly, bimonthly, or
                            quarterly.</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e1462 ">
                          <p style="margin-bottom:0;">Delivery Method</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e1468 ">
                          <p style="margin-bottom:0;">Select from Paper Billing, Electronic Statements
                            Online, or Email.</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e1462 ">
                          <p style="margin-bottom:0;">Billing Format</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e1468 ">
                          <p style="margin-bottom:0;">Ask the customer if they want a Detailed Bill or just
                            a Summary. Select the appropriate option.</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e1462 ">
                          <p style="margin-bottom:0;">Email Address</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e1468 ">
                          <p style="margin-bottom:0;">Specify the email address to which the customer wants
                            the electronic billing statement to be sent.</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e1462 ">
                          <p style="margin-bottom:0;">Billing Address Fields</p>
                        </td>

                        <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e1468 ">
                          <p style="margin-bottom:0;">Provide a complete billing address against which the
                            bill will be generated and mailed.</p>
                        </td>

                      </tr>
                    </tbody>
                  </table>
    - (Optional) Enter the Tax Details:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Tax Details fields">
                    <colgroup>
                      <col>
                      <col>
                    </colgroup>
                    <thead class="slds-text-title_caps ">
                      <tr class="">
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56503e1575">

                        </th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d56503e1578">

                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr class="">
                        <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e1575 ">
                          <p style="margin-bottom:0;">Tax Id</p>
                        </td>

                        <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e1578 ">
                          <p style="margin-bottom:0;">Enter the customer's Tax Id.</p>
                        </td>

                      </tr>
                      <tr class="">
                        <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e1575 ">
                          <p style="margin-bottom:0;">Tax Exemption</p>
                        </td>

                        <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d56503e1578 ">
                          <p style="margin-bottom:0;">Specify if the customer is exempted from tax or
                            not.</p>
                        </td>

                      </tr>
                    </tbody>
                  </table>
4. Click **Next**.
5. On the Premises Selection page, lookup for the service location and select from the displayed list. Click **Next**.
6. On the Type of Service page, select the **Product Type** for at least one of the listed services. Click **Next**.
7. On the Notification Preferences page, enter the customer preference for the following:
    
    - Billing Notifications
    - Payment Notifications
    - Outage Notifications
    - Offer and Promotions
    - Work Order Notifications
    - (Optional) Do Not Contact Time
    - Account Payment Type - Select Prepaid or Postpaid.
    - Auto Pay
8. Click **Next**.
9. Confirm the Move-In request.
10. Click **Next**.
11. Click **Finish**.

The existing customer is moved to a new premises and assigned a new utility service.