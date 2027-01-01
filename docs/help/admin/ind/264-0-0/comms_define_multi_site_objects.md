---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d13ef5168f43b657b5f761cef280c0352ae8d31609abb3655d5a79fdb13ebba8
title: Define Multi-Site Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_define_multi_site_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_define_multi_site_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e2d62d3c8a8467251655196838c7d0e4fbf8c2afb258b0851c013def874e28d
description: The Fall '19 and Winter '20 releases only supported the use of Service Point objects for Multi-Site locations. The Fall '20 release supports Service Point, Premises, Subscriber, and Service Account objects out of the box. You can configure additional objects.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Define Multi-Site Objects

The Fall '19 and Winter '20 releases only supported the use of Service Point objects for Multi-Site locations. The Fall '20 release supports Service Point, Premises, Subscriber, and Service Account objects out of the box. You can configure additional objects.

A Service Point is defined as an entry point for services to a Premises. The service provided to each Service Point is separately metered. This is useful for utility services such as electricity, gas, or water. measured. This is useful for services such as phone, internet, or TV.

For a range of variations on the object relationships described here, see Energy &amp; Utilities Cloud Customer Data Model.

Complete the following tasks in the order shown. You must create an Account and a Premises before you create a Service Point. After you create a Service Point, you can associate an Asset with an Account or a Premises and associate a parent Premises to an existing Premises.

## Create a Premises

A Premises represents a complex, building, or house together with its land and outbuildings, occupied by businesses or tenants. A Premises record can optionally represent a location within a Premises, such as a particular building on a property, a floor of a building, or some other subset of the larger Premises where equipment might be deployed.

1. Log in to Salesforce.
2. Click the + tab to see All Tabs.
3. Click Premises.
4. Click **New**.
5. Enter the following information.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Premises Information">
                <colgroup>
                  <col style="width:50%">
                  <col style="width:50%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43439e126">
                      <p style="margin-bottom:0;">Fields</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43439e132">
                      <p style="margin-bottom:0;">Description</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d43439e126 d43439e132 ">
                      <p style="margin-bottom:0;">Required
                        Fields</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e126 ">
                      <p style="margin-bottom:0;">Name</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e132 ">
                      <p style="margin-bottom:0;">Enter the name of the service point.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e126 ">
                      <p style="margin-bottom:0;">Street Address</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e132 ">
                      <p style="margin-bottom:0;">Enter a street address.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e126 ">
                      <p style="margin-bottom:0;">City</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e132 ">
                      <p style="margin-bottom:0;">Enter the city name.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e126 ">
                      <p style="margin-bottom:0;">State</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e132 ">
                      <p style="margin-bottom:0;">Enter the state.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e126 ">
                      <p style="margin-bottom:0;">Postal Code</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e132 ">
                      <p style="margin-bottom:0;">Enter the postal code.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d43439e126 d43439e132 ">
                      <p style="margin-bottom:0;">Optional
                        Fields</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e126 ">
                      <p style="margin-bottom:0;">Country</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e132 ">
                      <p style="margin-bottom:0;">Enter the name of the country.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e126 ">
                      <p style="margin-bottom:0;">Premises Identifier</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e132 ">
                      <p style="margin-bottom:0;">Enter a unique identifier for the premises.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e126 ">
                      <p style="margin-bottom:0;">Parent Premises</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e132 ">
                      <p style="margin-bottom:0;">Enter the parent name of the premises.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e126 ">
                      <p style="margin-bottom:0;">Premises Type</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e132 ">
                      <p style="margin-bottom:0;">Enter the premises type. For example, Duplex, Condominium,
                        Commercial Building, Floor, Floor Section, Apartment
                        Building.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e126 ">
                      <p style="margin-bottom:0;">Status</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e132 ">
                      <p style="margin-bottom:0;">Enter the status of the premises. For example, Connected, Vacant,
                        Install in Progress, Planned, Inactive.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e126 ">
                      <p style="margin-bottom:0;">Premises Number</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e132 ">
                      <p style="margin-bottom:0;">Enter a unique number for the premises.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e126 ">
                      <p style="margin-bottom:0;">Geolocation (Latitude)</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e132 ">
                      <p style="margin-bottom:0;">Specify a latitude for the premises.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e126 ">
                      <p style="margin-bottom:0;">Geolocation (Longitude)</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e132 ">
                      <p style="margin-bottom:0;">Specify a longitude for the premises.</p>
                    </td>

                  </tr>
                </tbody>
              </table>
6. Click **Save**.

## Create an Account

You can use Account objects for Multi-Site locations.

1. Log in to Salesforce.
2. Click the + tab to see All Tabs.
3. Click Accounts.
4. Click **New**.
5. Enter the Account Name.
6. Search for and associate the Premises you created to this Account.
7. Click Save.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    If the Account has a parent Account, all the service points linked to the parent Account are retrieved.

## Create a New Service Point

You can use Service Point objects for Multi-Site locations.

1. Log in to Salesforce.
2. Click the + tab to see All Tabs.
3. Click Service Points.
4. Click **New**.
5. Enter the following information.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Service Point Fields and Descriptions">
                <colgroup>
                  <col style="width:50%">
                  <col style="width:50%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43439e523">
                      <p style="margin-bottom:0;">Fields</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43439e529">
                      <p style="margin-bottom:0;">Description</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d43439e523 d43439e529 ">
                      <p style="margin-bottom:0;">Required
                        Fields</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e523 ">
                      <p style="margin-bottom:0;">Service Point Name</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e529 ">
                      <p style="margin-bottom:0;">Enter a name for the service point.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e523 ">
                      <p style="margin-bottom:0;">Premises</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e529 ">
                      <p style="margin-bottom:0;">Search for and select the premise that this service applies
                        to.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e523 ">
                      <p style="margin-bottom:0;">Service Type</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e529 ">
                      <p>Select the type of service that you want to associate with this
                        service point.</p>
                      <p style="margin-bottom:0;">For example, the
                        Service Type can be electricity, gas, or water.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d43439e523 d43439e529 ">
                      <p style="margin-bottom:0;">Optional
                        Fields</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e523 ">
                      <p style="margin-bottom:0;">Market Identifier</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e529 ">
                      <p style="margin-bottom:0;">Enter a unique number for the market identifier.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e523 ">
                      <p style="margin-bottom:0;">Meter</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e529 ">
                      <p style="margin-bottom:0;">Search for an select the meter that you want to associate with
                        this service point.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e523 ">
                      <p style="margin-bottom:0;">Service Point Number</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e529 ">
                      <p style="margin-bottom:0;">Enter a service point number.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e523 ">
                      <p style="margin-bottom:0;">Status</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e529 ">
                      <p>Select a status for this service point.</p>
                      <ul>
                        <li>
                          <p>Connected</p>
                        </li>

                        <li>
                          <p>Vacant</p>
                        </li>

                        <li>
                          <p>Install in Progress</p>
                        </li>

                        <li>
                          <p>Inactive</p>
                        </li>

                      </ul>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e523 ">
                      <p style="margin-bottom:0;">Activation Date</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43439e529 ">
                      <p style="margin-bottom:0;">Specify the date by which you want the Service Point to be
                        activated.</p>
                    </td>

                  </tr>
                </tbody>
              </table>
6. Click **Save**.

## Associate a New Asset to an Account and Premises

You can link an Asset to an Account and Premises.

1. Log in to Salesforce.
2. Search for and open the Service Point record you created.
3. Click **New Asset**.
4. Enter the Asset Name.
5. Search for the Account you created and associate it with the Service Point.
6. Search for the Premises you created and associate it with this Service Point.
7. Click **Save**.

## Associate a Parent Premises to an Existing Premises

You can associate a parent Premises to a new or existing Premises.

1. Log in to Salesforce.
2. Search for and open the Premises record to which you want to associate a parent Premises.
3. Click **Edit** in the Parent Premises field.
4. Click Search to associate an existing Premises.
5. Click **New** to create a new parent Account to associate to the existing Premises.
6. Click **Save**.