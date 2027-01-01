---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8e7172facbeab03789e91a9dbb042153b972e25de68243ddad4c1ef04c77896
title: Data Model Updates for Insurance Spring '21
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_data_model_updates_for_insurance_spring__21.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_data_model_updates_for_insurance_spring__21.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a00c920f76b71a9154952e63d155391d5fecd2942462ce9c0b32fd6813ca9e9
description: These are the data model updates for this release.
products:
  - Insurance
release: "264"
---
# Data Model Updates for Insurance Spring '21

These are the data model updates for this release.

## New Data Model Objects

We added these objects to the data model for this release:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e44">
              <p style="margin-bottom:0;">New Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e50">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e59">
              <p style="margin-bottom:0;">Cached Data Set</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e65">
              <p>This object is used to group records in caching objects, such as
                the Datastore, and control the activation of the group using the
                IsActive flag.</p>
              <p>This object includes the following
                fields:</p>
              <ul>
                <li>
                  <p>CachedDataSet Name</p>
                </li>

                <li>
                  <p>Is Active: Indicates if the
                    cached data set is active.</p>
                </li>

              </ul>
            </th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e92">
              <p style="margin-bottom:0;">Contract Group</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e98">
              <p>This object represents a collection of service points or service
                accounts.</p>
              <p>This object includes the following
                fields:</p>
              <ul>
                <li>
                  <p>Contract</p>
                </li>

                <li>
                  <p>Quote Group</p>
                </li>

              </ul>
            </th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e125">
              <p style="margin-bottom:0;">Generic DocuSign Document</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e131">
              <p id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226804302292"><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226804302292"><!-- --></a>This object provides information about the documents attached in a
                DocuSign eSignature envelope.</p>
              <p id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226804458828"><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226804458828"><!-- --></a>This object includes the following fields:</p><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_itemizedlist-idm2663226804405846"><!-- --></a>
              <ul id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_itemizedlist-idm2663226804405846">
                <li>
                  <p>Document Identifier: A document
                    identifier within a DocuSign envelope.</p>
                </li>

                <li>
                  <p>Document Name</p>
                </li>

                <li>
                  <p>Document Source Id: SObject Id
                    where the document was sourced.</p>
                </li>

                <li>
                  <p>Document Source Type: SObject
                    where the document was sourced.</p>
                </li>

                <li>
                  <p>Generic Envelope</p>
                </li>

                <li>
                  <p>Envelope Identifier</p>
                </li>

                <li>
                  <p>File Extension: File extension
                    of the document that was sourced.</p>
                </li>

              </ul>
            </th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e189">
              <p style="margin-bottom:0;">Generic DocuSign Envelope</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e195">
              <p>This object stores information about DocuSign
                envelopes.</p>
              <p>This object includes the following
                fields:</p><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_itemizedlist-idm2663226804653592"><!-- --></a>
              <ul id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_itemizedlist-idm2663226804653592">
                <li>
                  <p>Completed Date: Date the
                    envelope was completed.</p>
                </li>

                <li>
                  <p>Declined Date</p>
                </li>

                <li>
                  <p>Email Message: Message sent to
                    the recipient.</p>
                </li>

                <li>
                  <p>Email Subject</p>
                </li>

                <li>
                  <p>Envelope Identifier</p>
                </li>

                <li>
                  <p>Envelope Uri</p>
                </li>

                <li>
                  <p>Last Poll Date</p>
                </li>

                <li>
                  <p>Opportunity</p>
                </li>

                <li>
                  <p>Order</p>
                </li>

                <li>
                  <p>Quote</p>
                </li>

                <li>
                  <p>Sent Date</p>
                </li>

                <li>
                  <p>Status</p>
                </li>

                <li>
                  <p>Status Date: Date the envelope
                    status was updated.</p>
                </li>

                <li>
                  <p>Viewed Date</p>
                </li>

                <li>
                  <p>Voided Date</p>
                </li>

                <li>
                  <p>Voided Reason</p>
                </li>

              </ul>
            </th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e309">
              <p style="margin-bottom:0;">Generic DocuSign Recipient</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e315">
              <p>This object provides information about the status of each
                recipient in a DocuSign eSignature envelope.</p>
              <p>This object
                includes the following fields:</p><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_itemizedlist-idm2663226804913472"><!-- --></a>
              <ul id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_itemizedlist-idm2663226804913472">
                <li>
                  <p>Access Code: This optional
                    element specifies the access code a recipient has to enter to
                    validate their identity.</p>
                </li>

                <li>
                  <p>Contact</p>
                </li>

                <li>
                  <p>Date Declined</p>
                </li>

                <li>
                  <p>Date Delivered</p>
                </li>

                <li>
                  <p>Date Sent</p>
                </li>

                <li>
                  <p>Date Signed</p>
                </li>

                <li>
                  <p>Decline Reason</p>
                </li>

                <li>
                  <p>Delivery Method</p>
                </li>

                <li>
                  <p>Generic Envelope</p>
                </li>

                <li>
                  <p>Envelope Identifier</p>
                </li>

                <li>
                  <p>Host Email: This is used for
                    recipients that sign in-person.</p>
                </li>

                <li>
                  <p>Language</p>
                </li>

                <li>
                  <p>Recipient Name</p>
                </li>

                <li>
                  <p>Recipient Id</p>
                </li>

                <li>
                  <p>Routing Order</p>
                </li>

                <li>
                  <p>Signer Name</p>
                </li>

                <li>
                  <p>Status</p>
                </li>

                <li>
                  <p>Type</p>
                </li>

              </ul>
            </th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e441">
              <p style="margin-bottom:0;">Opportunity Group</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e447">
              <p>This object represents a collection of service points, service
                accounts, or any other grouping object.</p>
              <p>This object includes
                the following fields:</p><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_itemizedlist-idm2663226805090232"><!-- --></a>
              <ul id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_itemizedlist-idm2663226805090232">
                <li>
                  <p>Async Job: Stores the
                    asynchronous job ID of any jobs running on this group.</p>
                </li>

                <li>
                  <p>Async Operation: Stores the
                    asynchronous operation name of the group when it is locked for
                    asynchronous operation.</p>
                </li>

                <li>
                  <p>Description</p>
                </li>

                <li>
                  <p>Expected Member Count</p>
                </li>

                <li>
                  <p>Group Cart: Reference to group
                    cart or associate cart.</p>
                </li>

                <li>
                  <p>Has Unapplied Group
                    Items</p>
                </li>

                <li>
                  <p>Locked By User: Indicates if an
                    opportunity group is locked by a user.</p>
                </li>

                <li>
                  <p>Locked For: Reason for locking
                    the opportunity group.</p>
                </li>

                <li>
                  <p>Member Count</p>
                </li>

                <li>
                  <p>Member Type: Stores developer
                    name of CPQ Member Type custom metadata.</p>
                </li>

                <li>
                  <p>Multi Service Message Data:
                    Stores messages that are generated and displayed in a MultiService
                    feature.</p>
                </li>

                <li>
                  <p>Group One Time Cost Total:
                    Final one-time cost total of all individual group items.</p>
                </li>

                <li>
                  <p>One Time Margin Total</p>
                </li>

                <li>
                  <p>Group One Time Total: Final
                    one-time total of all individual group items.</p>
                </li>

                <li>
                  <p>Opportunity Group Margin
                    Total</p>
                </li>

                <li>
                  <p>Opportunity</p>
                </li>

                <li>
                  <p>Group Recurring Cost Total:
                    Final total of the recurring cost of all individual group
                    items.</p>
                </li>

                <li>
                  <p>Recurring Margin Total</p>
                </li>

                <li>
                  <p>Group Recurring Total: Final
                    recurring total of all individual group items.</p>
                </li>

                <li>
                  <p>Group Usage Cost Total: Final
                    usage cost total of all individual group items.</p>
                </li>

                <li>
                  <p>Usage Margin Total</p>
                </li>

                <li>
                  <p>Group Usage Price Total: Final
                    usage price total of all individual group items.</p>
                </li>

              </ul>
            </th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e597">
              <p style="margin-bottom:0;">Order Group</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e603">
              <p>This object represents a collection of service points or service
                accounts.</p>
              <p>This object includes the following
                fields:</p><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_itemizedlist-idm2663226805228786"><!-- --></a>
              <ul id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_itemizedlist-idm2663226805228786">
                <li>
                  <p>Async Job: Stores the
                    asynchronous job ID of any jobs running on this group.</p>
                </li>

                <li>
                  <p>Async Operation: Stores the
                    asynchronous operation name of the group when it is locked for
                    asynchronous operation.</p>
                </li>

                <li>
                  <p>Description</p>
                </li>

                <li>
                  <p>Expected Member Count</p>
                </li>

                <li>
                  <p>Group Cart: Reference to group
                    cart or associate cart.</p>
                </li>

                <li>
                  <p>Has Unapplied Group
                    Items</p>
                </li>

                <li>
                  <p>Locked By User: Indicates if an
                    opportunity group is locked by a user.</p>
                </li>

                <li>
                  <p>Locked For: Reason for locking
                    the opportunity group.</p>
                </li>

                <li>
                  <p>Member Count</p>
                </li>

                <li>
                  <p>Member Type: Stores developer
                    name of CPQ Member Type custom metadata.</p>
                </li>

                <li>
                  <p>Multi Service Message Data:
                    Stores messages that are generated and displayed in a MultiService
                    feature.</p>
                </li>

                <li>
                  <p>Group One Time Cost Total:
                    Final one-time cost total of all individual group items.</p>
                </li>

                <li>
                  <p>One Time Margin Total</p>
                </li>

                <li>
                  <p>Group One Time Total: Final
                    one-time total of all individual group items.</p>
                </li>

                <li>
                  <p>Order Group Margin Total</p>
                </li>

                <li>
                  <p>Order</p>
                </li>

                <li>
                  <p>Quote Group: Corresponding
                    Quote Group from which this record is created.</p>
                </li>

                <li>
                  <p>Group Recurring Cost Total:
                    Final total of the recurring cost of all individual group
                    items.</p>
                </li>

                <li>
                  <p>Recurring Margin Total</p>
                </li>

                <li>
                  <p>Group Recurring Total: Final
                    recurring total of all individual group items.</p>
                </li>

                <li>
                  <p>Group Usage Cost Total: Final
                    usage cost total of all individual group items.</p>
                </li>

                <li>
                  <p>Usage Margin Total</p>
                </li>

                <li>
                  <p>Group Usage Price Total: Final
                    usage price total of all individual group items.</p>
                </li>

              </ul>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Order Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e44 d399875e59 d399875e92 d399875e125 d399875e189 d399875e309 d399875e441 d399875e597 ">
              <p style="margin-bottom:0;">Quote Group</p>
            </td>

            <td data-label="This object represents a collection of service points or service accounts. This object includes the following fields: Async Job: Stores the asynchronous job ID of any jobs running on this group. Async Operation: Stores the asynchronous operation name of the group when it is locked for asynchronous operation. Description Expected Member Count Group Cart: Reference to group cart or associate cart. Has Unapplied Group Items Locked By User: Indicates if an opportunity group is locked by a user. Locked For: Reason for locking the opportunity group. Member Count Member Type: Stores developer name of CPQ Member Type custom metadata. Multi Service Message Data: Stores messages that are generated and displayed in a MultiService feature. Group One Time Cost Total: Final one-time cost total of all individual group items. One Time Margin Total Group One Time Total: Final one-time total of all individual group items. Order Group Margin Total Order Quote Group: Corresponding Quote Group from which this record is created. Group Recurring Cost Total: Final total of the recurring cost of all individual group items. Recurring Margin Total Group Recurring Total: Final recurring total of all individual group items. Group Usage Cost Total: Final usage cost total of all individual group items. Usage Margin Total Group Usage Price Total: Final usage price total of all individual group items." class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e50 d399875e65 d399875e98 d399875e131 d399875e195 d399875e315 d399875e447 d399875e603 ">
              <p>A quote group can be a collection of service points or service
                accounts.</p>
              <p>This object includes the following
                fields:</p><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_itemizedlist-idm2663226805455606"><!-- --></a>
              <ul id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_itemizedlist-idm2663226805455606">
                <li>
                  <p>Async Job: Stores the
                    asynchronous job ID of any jobs running on this group.</p>
                </li>

                <li>
                  <p>Async Operation: Stores the
                    asynchronous operation name of the group when it is locked for
                    asynchronous operation.</p>
                </li>

                <li>
                  <p>Description</p>
                </li>

                <li>
                  <p>Expected Member Count</p>
                </li>

                <li>
                  <p>Group Cart: Reference to group
                    cart or associate cart.</p>
                </li>

                <li>
                  <p>Has Unapplied Group
                    Items</p>
                </li>

                <li>
                  <p>Locked By User: Indicates if an
                    opportunity group is locked by a user.</p>
                </li>

                <li>
                  <p>Locked For: Reason for locking
                    the opportunity group.</p>
                </li>

                <li>
                  <p>Member Count</p>
                </li>

                <li>
                  <p>Member Type: Stores developer
                    name of CPQ Member Type custom metadata.</p>
                </li>

                <li>
                  <p>Multi Service Message Data:
                    Stores messages that are generated and displayed in a MultiService
                    feature.</p>
                </li>

                <li>
                  <p>Group One Time Cost Total:
                    Final one-time cost total of all individual group items.</p>
                </li>

                <li>
                  <p>One Time Margin Total</p>
                </li>

                <li>
                  <p>Group One Time Total: Final
                    one-time total of all individual group items.</p>
                </li>

                <li>
                  <p>Quote</p>
                </li>

                <li>
                  <p>Quote Group Margin Total</p>
                </li>

                <li>
                  <p>Group Recurring Cost Total:
                    Final total of the recurring cost of all individual group
                    items.</p>
                </li>

                <li>
                  <p>Recurring Margin Total</p>
                </li>

                <li>
                  <p>Group Recurring Total: Final
                    recurring total of all individual group items.</p>
                </li>

                <li>
                  <p>Group Usage Cost Total: Final
                    usage cost total of all individual group items.</p>
                </li>

                <li>
                  <p>Usage Margin Total</p>
                </li>

                <li>
                  <p>Group Usage Price Total: Final
                    usage price total of all individual group items.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Order Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e44 d399875e59 d399875e92 d399875e125 d399875e189 d399875e309 d399875e441 d399875e597 ">
              <p style="margin-bottom:0;">Vlocity Contract Service Log</p>
            </td>

            <td data-label="This object represents a collection of service points or service accounts. This object includes the following fields: Async Job: Stores the asynchronous job ID of any jobs running on this group. Async Operation: Stores the asynchronous operation name of the group when it is locked for asynchronous operation. Description Expected Member Count Group Cart: Reference to group cart or associate cart. Has Unapplied Group Items Locked By User: Indicates if an opportunity group is locked by a user. Locked For: Reason for locking the opportunity group. Member Count Member Type: Stores developer name of CPQ Member Type custom metadata. Multi Service Message Data: Stores messages that are generated and displayed in a MultiService feature. Group One Time Cost Total: Final one-time cost total of all individual group items. One Time Margin Total Group One Time Total: Final one-time total of all individual group items. Order Group Margin Total Order Quote Group: Corresponding Quote Group from which this record is created. Group Recurring Cost Total: Final total of the recurring cost of all individual group items. Recurring Margin Total Group Recurring Total: Final recurring total of all individual group items. Group Usage Cost Total: Final usage cost total of all individual group items. Usage Margin Total Group Usage Price Total: Final usage price total of all individual group items." class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e50 d399875e65 d399875e98 d399875e131 d399875e195 d399875e315 d399875e447 d399875e603 ">
              <p>This object contains information about contract service requests
                made.</p>
              <p id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226805876380"><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226805876380"><!-- --></a>This object includes the following fields:</p>
              <ul>
                <li>
                  <p>Context Id</p>
                </li>

                <li>
                  <p>Context Type</p>
                </li>

                <li>
                  <p>DateTime Accepted</p>
                </li>

                <li>
                  <p>DateTime Completed</p>
                </li>

                <li>
                  <p>DateTime Started</p>
                </li>

                <li>
                  <p>Job Type</p>
                </li>

                <li>
                  <p>Request Data</p>
                </li>

                <li>
                  <p>Response Data</p>
                </li>

                <li>
                  <p>Service Type</p>
                </li>

                <li>
                  <p>Status</p>
                </li>

                <li>
                  <p>User Id</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Enhanced Data Model Objects

We added fields and made other enhancements to the following objects for this release:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e1028">
              <p style="margin-bottom:0;">Enhanced Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e1034">
              <p style="margin-bottom:0;">What's Changed</p>
            </th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e1043">
              <p style="margin-bottom:0;">Asset</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e1049">
              <p>This object includes the following fields:</p>
              <ul>
                <li>
                  <p>Product Group Key</p>
                </li>

                <li>
                  <p>Product Hierarchy Group Key
                    Path: Stores the result string obtained by replacing
                    every Product Id in the Product Hierarchy Path with its Version
                    Group key.</p>
                </li>

              </ul>
            </th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e1073">
              <p style="margin-bottom:0;">Vlocity Attribute</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e1079">
              <p>This object represents the definition of an attribute which can be
                used to profile, describe or configure items tracked in the
                database.</p>
              <p>This object includes the following
                field:</p>
              <ul>
                <li>
                  <p>Exclude From Basket Cache:
                    Indicates if a product attribute should be excluded from the Basket
                    Cache Key. When this field is set to false, the attribute is
                    included while generating the Basket Cache Key.</p>
                </li>

              </ul>
            </th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e1100">
              <p style="margin-bottom:0;">Catalog Product Relationship</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e1106">
              <p>This object includes the following field:</p>
              <ul>
                <li>
                  <p>Product Group Key: Version
                    group key of the product.</p>
                </li>

              </ul>
            </th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e1124">
              <p style="margin-bottom:0;">Contract</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e1130">
              <p>This object includes the following fields:</p>
              <ul>
                <li>
                  <p>Contract Group</p>
                </li>

                <li>
                  <p>Last DocuSign Envelope
                    Id</p>
                </li>

                <li>
                  <p>Last DocuSign Envelope
                    Status</p>
                </li>

                <li>
                  <p>Last DocuSign Job Id</p>
                </li>

              </ul>
            </th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e1167">
              <p style="margin-bottom:0;">Contract Document</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e1173">
              <p>This object represents an online version of a contract document. A
                contract document can have physical files, like Word or PDF files,
                attached to it.</p>
              <p id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226807481998"><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226807481998"><!-- --></a>This object includes the following fields:</p>
              <ul>
                <li>
                  <p>Contains Reconcile Redlines:
                    Indicates if the contract reconcile section contains at least one
                    redline.</p>
                </li>

                <li>
                  <p>Count Of Contains Reconcile
                    Redlines: Total count of sections that contain redlines
                    in the document version.</p>
                </li>

                <li>
                  <p>Is Section Info Stored On Doc:
                    Indicates whether the Section Id information is populated on the
                    document generated through Docx Templates.</p>
                </li>

              </ul>
            </th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e1206">
              <p style="margin-bottom:0;">Contract Document Section</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e1212">
              <p>This object contains details about each section of a generated
                contract document.</p>
              <p id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226807236690"><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226807236690"><!-- --></a>This object includes the following fields:</p>
              <ul>
                <li>
                  <p>Contains Reconcile Redlines:
                    Indicates if the contract reconcile section contains at least one
                    redline.</p>
                </li>

                <li>
                  <p>Remove Line After Section: If
                    checked, a new line is not added after the section.</p>
                </li>

              </ul>
            </th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e1239">
              <p style="margin-bottom:0;">Customer Interaction Topic</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e1245">
              <p>This object captures data discussed or addressed during a customer
                interaction such as a customer account, a customer asset, a quote, or a
                case. This object could even be a specific field or aspect of an object
                such as a charge on a bill or a co-pay on a health insurance
                coverage.</p>
              <p>This object includes the following
                fields:</p>
              <ul>
                <li>
                  <p>Outcome: Captures the end
                    result of the customer interaction topic.</p>
                </li>

                <li>
                  <p>Process Name: Captures the
                    guided process that has created the customer interaction
                    topic.</p>
                </li>

                <li>
                  <p>Reason: Captures the reason of
                    the outcome.</p>
                </li>

                <li>
                  <p>Subscription: Records the
                    subscription ID related to the customer interaction topic.</p>
                </li>

              </ul>
            </th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e1284">
              <p style="margin-bottom:0;">Vlocity Data Store</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e1290">
              <p>This object is to be used as a persistent cache.</p>
              <p>This
                object includes the following field:</p>
              <ul>
                <li>
                  <p>Cached Data Set: Identifies a
                    Cached Data Set entry.</p>
                </li>

              </ul>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Vlocity Data Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1028 d399875e1043 d399875e1073 d399875e1100 d399875e1124 d399875e1167 d399875e1206 d399875e1239 d399875e1284 ">
              <p style="margin-bottom:0;">Document</p>
            </td>

            <td data-label="This object is to be used as a persistent cache. This object includes the following field: Cached Data Set: Identifies a Cached Data Set entry." class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1034 d399875e1049 d399875e1079 d399875e1106 d399875e1130 d399875e1173 d399875e1212 d399875e1245 d399875e1290 ">
              <p>This object includes the following field:</p>
              <ul>
                <li>
                  <p>Document Source Id</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Data Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1028 d399875e1043 d399875e1073 d399875e1100 d399875e1124 d399875e1167 d399875e1206 d399875e1239 d399875e1284 ">
              <p style="margin-bottom:0;">Document Section</p>
            </td>

            <td data-label="This object is to be used as a persistent cache. This object includes the following field: Cached Data Set: Identifies a Cached Data Set entry." class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1034 d399875e1049 d399875e1079 d399875e1106 d399875e1130 d399875e1173 d399875e1212 d399875e1245 d399875e1290 ">
              <p>This object includes the following field:</p>
              <ul>
                <li>
                  <p>Remove Line After Section: If
                    checked, a new line is not added after the section.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Data Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1028 d399875e1043 d399875e1073 d399875e1100 d399875e1124 d399875e1167 d399875e1206 d399875e1239 d399875e1284 ">
              <p style="margin-bottom:0;">Document Template</p>
            </td>

            <td data-label="This object is to be used as a persistent cache. This object includes the following field: Cached Data Set: Identifies a Cached Data Set entry." class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1034 d399875e1049 d399875e1079 d399875e1106 d399875e1130 d399875e1173 d399875e1212 d399875e1245 d399875e1290 ">
              <p>This object includes the following field:</p>
              <ul>
                <li id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_listitem-idm2663226761391186"><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_listitem-idm2663226761391186"><!-- --></a>
                  <p>Is Section Ids Replaced: If
                    checked, indicates that the DOCX contract boundary sections have
                    been processed.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Data Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1028 d399875e1043 d399875e1073 d399875e1100 d399875e1124 d399875e1167 d399875e1206 d399875e1239 d399875e1284 ">
              <p style="margin-bottom:0;">Document Template Section</p>
            </td>

            <td data-label="This object is to be used as a persistent cache. This object includes the following field: Cached Data Set: Identifies a Cached Data Set entry." class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1034 d399875e1049 d399875e1079 d399875e1106 d399875e1130 d399875e1173 d399875e1212 d399875e1245 d399875e1290 ">
              <p id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2664840142086778"><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2664840142086778"><!-- --></a>This object includes the following field:</p>
              <ul>
                <li>
                  <p>Remove Line After Section: If
                    checked, a new line is not added after the section.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Data Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1028 d399875e1043 d399875e1073 d399875e1100 d399875e1124 d399875e1167 d399875e1206 d399875e1239 d399875e1284 ">
              <p style="margin-bottom:0;">Docusign Envelope Object Limits</p>
            </td>

            <td data-label="This object is to be used as a persistent cache. This object includes the following field: Cached Data Set: Identifies a Cached Data Set entry." class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1034 d399875e1049 d399875e1079 d399875e1106 d399875e1130 d399875e1173 d399875e1212 d399875e1245 d399875e1290 ">
              <p id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2666453522782370"><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2666453522782370"><!-- --></a>This object includes the following field:</p>
              <ul>
                <li>
                  <p>Setup Value</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Data Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1028 d399875e1043 d399875e1073 d399875e1100 d399875e1124 d399875e1167 d399875e1206 d399875e1239 d399875e1284 ">
              <p style="margin-bottom:0;">Docusign Envelope Object Setting</p>
            </td>

            <td data-label="This object is to be used as a persistent cache. This object includes the following field: Cached Data Set: Identifies a Cached Data Set entry." class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1034 d399875e1049 d399875e1079 d399875e1106 d399875e1130 d399875e1173 d399875e1212 d399875e1245 d399875e1290 ">
              <p>This object includes the following fields:</p>
              <ul>
                <li>
                  <p>Docusign Account Brand</p>
                </li>

                <li>
                  <p>Docusign Expire After</p>
                </li>

                <li>
                  <p>DocuSign Expire Enabled</p>
                </li>

                <li>
                  <p>DocuSign Expire Warn</p>
                </li>

                <li>
                  <p>DocuSign Reminder Delay</p>
                </li>

                <li>
                  <p>DocuSign Reminder
                    Frequency</p>
                </li>

                <li>
                  <p>DocuSign Reminder
                    Enabled</p>
                </li>

                <li>
                  <p>DocuSign Use Account Default
                    Notification</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Data Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1028 d399875e1043 d399875e1073 d399875e1100 d399875e1124 d399875e1167 d399875e1206 d399875e1239 d399875e1284 ">
              <p style="margin-bottom:0;">Vlocity OmniScript</p>
            </td>

            <td data-label="This object is to be used as a persistent cache. This object includes the following field: Cached Data Set: Identifies a Cached Data Set entry." class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1034 d399875e1049 d399875e1079 d399875e1106 d399875e1130 d399875e1173 d399875e1212 d399875e1245 d399875e1290 ">
              <p>This object includes the following field:</p>
              <ul>
                <li>
                  <p>Omni Process Type: Indicates
                    the type of Omni Process - OmniScript, Integration Procedure, or
                    Test Procedure.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Data Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1028 d399875e1043 d399875e1073 d399875e1100 d399875e1124 d399875e1167 d399875e1206 d399875e1239 d399875e1284 ">
              <p style="margin-bottom:0;">Saved OmniScript</p>
            </td>

            <td data-label="This object is to be used as a persistent cache. This object includes the following field: Cached Data Set: Identifies a Cached Data Set entry." class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1034 d399875e1049 d399875e1079 d399875e1106 d399875e1130 d399875e1173 d399875e1212 d399875e1245 d399875e1290 ">
              <p>This object includes the following field:</p>
              <ul>
                <li>
                  <p>Custom Status</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Data Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1028 d399875e1043 d399875e1073 d399875e1100 d399875e1124 d399875e1167 d399875e1206 d399875e1239 d399875e1284 ">
              <p style="margin-bottom:0;">Opportunity Product</p>
            </td>

            <td data-label="This object is to be used as a persistent cache. This object includes the following field: Cached Data Set: Identifies a Cached Data Set entry." class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1034 d399875e1049 d399875e1079 d399875e1106 d399875e1130 d399875e1173 d399875e1212 d399875e1245 d399875e1290 ">
              <p id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm26612907045564738"><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm26612907045564738"><!-- --></a>This object includes the following fields:</p>
              <ul>
                <li>
                  <p>Product Group Key: Version
                    Group Key of Product.</p>
                </li>

                <li>
                  <p>Product Hierarchy Group Key
                    Path: Stores the string resulting from replacing every
                    Product Id in the Product Hierarchy Path with its Version Group
                    key.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Data Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1028 d399875e1043 d399875e1073 d399875e1100 d399875e1124 d399875e1167 d399875e1206 d399875e1239 d399875e1284 ">
              <p style="margin-bottom:0;">Order</p>
            </td>

            <td data-label="This object is to be used as a persistent cache. This object includes the following field: Cached Data Set: Identifies a Cached Data Set entry." class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1034 d399875e1049 d399875e1079 d399875e1106 d399875e1130 d399875e1173 d399875e1212 d399875e1245 d399875e1290 ">
              <p id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm26614520426260330"><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm26614520426260330"><!-- --></a>This object includes the following fields:</p>
              <ul>
                <li>
                  <p>First Submitted Date: Date of
                    first submission to order management.</p>
                </li>

                <li>
                  <p>Multi Service Message Data:
                    Stores messages that are generated and displayed in a MultiService
                    feature.</p>
                </li>

                <li>
                  <p>Queued Timestamp: Timestamp
                    when order submission is queued.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Data Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1028 d399875e1043 d399875e1073 d399875e1100 d399875e1124 d399875e1167 d399875e1206 d399875e1239 d399875e1284 ">
              <p style="margin-bottom:0;">Order Product</p>
            </td>

            <td data-label="This object is to be used as a persistent cache. This object includes the following field: Cached Data Set: Identifies a Cached Data Set entry." class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1034 d399875e1049 d399875e1079 d399875e1106 d399875e1130 d399875e1173 d399875e1212 d399875e1245 d399875e1290 ">
              <p id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm26619360568347106"><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm26619360568347106"><!-- --></a>This object includes the following fields:</p><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_itemizedlist-idm26620973949042698"><!-- --></a>
              <ul id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_itemizedlist-idm26620973949042698">
                <li>
                  <p>Product Group Key: Version
                    Group Key of Product.</p>
                </li>

                <li>
                  <p>Product Hierarchy Group Key
                    Path: Stores the string resulting from replacing every
                    Product Id in the Product Hierarchy Path with its Version Group
                    key.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Data Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1028 d399875e1043 d399875e1073 d399875e1100 d399875e1124 d399875e1167 d399875e1206 d399875e1239 d399875e1284 ">
              <p style="margin-bottom:0;">Product Override Definition</p>
            </td>

            <td data-label="This object is to be used as a persistent cache. This object includes the following field: Cached Data Set: Identifies a Cached Data Set entry." class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1034 d399875e1049 d399875e1079 d399875e1106 d399875e1130 d399875e1173 d399875e1212 d399875e1245 d399875e1290 ">
              <p>This object identifies an overriding product child item or
                attribute assignment.</p>
              <p id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm26622587329738290"><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm26622587329738290"><!-- --></a>This object includes the following fields:</p><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_itemizedlist-idm26624200710433882"><!-- --></a>
              <ul id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_itemizedlist-idm26624200710433882">
                <li>
                  <p>Product Group Key: Version
                    Group Key of Product.</p>
                </li>

                <li>
                  <p>Product Hierarchy Group Key
                    Path: Stores the string resulting from replacing every
                    Product Id in the Product Hierarchy Path with its Version Group
                    key.</p>
                </li>

                <li>
                  <p>Promotion Item Group Key:
                    Global group key of the promotion item.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Data Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1028 d399875e1043 d399875e1073 d399875e1100 d399875e1124 d399875e1167 d399875e1206 d399875e1239 d399875e1284 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

            <td data-label="This object is to be used as a persistent cache. This object includes the following field: Cached Data Set: Identifies a Cached Data Set entry." class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1034 d399875e1049 d399875e1079 d399875e1106 d399875e1130 d399875e1173 d399875e1212 d399875e1245 d399875e1290 ">
              <p id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226762036140"><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226762036140"><!-- --></a>This object includes the following fields:</p>
              <ul>
                <li>
                  <p>Object Type Name</p>
                </li>

                <li>
                  <p>Specification Type Name</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Data Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1028 d399875e1043 d399875e1073 d399875e1100 d399875e1124 d399875e1167 d399875e1206 d399875e1239 d399875e1284 ">
              <p style="margin-bottom:0;">Product Child Item</p>
            </td>

            <td data-label="This object is to be used as a persistent cache. This object includes the following field: Cached Data Set: Identifies a Cached Data Set entry." class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1034 d399875e1049 d399875e1079 d399875e1106 d399875e1130 d399875e1173 d399875e1212 d399875e1245 d399875e1290 ">
              <p>This object represents relationships between the parent insurance
                product (such as plan types and policy types) and its child component
                specifications including coverages, insured parties and insured
                items.</p>
              <p id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226762324858"><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226762324858"><!-- --></a>This object includes the following fields:</p>
              <ul>
                <li>
                  <p>Child Product Name</p>
                </li>

                <li>
                  <p>Parent Product Name</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Data Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1028 d399875e1043 d399875e1073 d399875e1100 d399875e1124 d399875e1167 d399875e1206 d399875e1239 d399875e1284 ">
              <p style="margin-bottom:0;">Product Configuration Procedure</p>
            </td>

            <td data-label="This object is to be used as a persistent cache. This object includes the following field: Cached Data Set: Identifies a Cached Data Set entry." class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1034 d399875e1049 d399875e1079 d399875e1106 d399875e1130 d399875e1173 d399875e1212 d399875e1245 d399875e1290 ">
              <p>This object acts on attributes to hide them, disable them, require
                a value for them, assign a specific value to them or constrain the
                available choices for them.</p>
              <p id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226762562782"><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226762562782"><!-- --></a>This object includes the following field:</p>
              <ul>
                <li>
                  <p>Product Group Key: Version
                    group key of product.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Data Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1028 d399875e1043 d399875e1073 d399875e1100 d399875e1124 d399875e1167 d399875e1206 d399875e1239 d399875e1284 ">
              <p style="margin-bottom:0;">Product Relationship</p>
            </td>

            <td data-label="This object is to be used as a persistent cache. This object includes the following field: Cached Data Set: Identifies a Cached Data Set entry." class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1034 d399875e1049 d399875e1079 d399875e1106 d399875e1130 d399875e1173 d399875e1212 d399875e1245 d399875e1290 ">
              <p>This object represents relationships between two insurance
                products and their child components that defines the optional coverage
                specifications for a policy.</p>
              <p id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226762784296"><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226762784296"><!-- --></a>This object includes the following fields:</p><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_itemizedlist-idm2663226762798036"><!-- --></a>
              <ul id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_itemizedlist-idm2663226762798036">
                <li>
                  <p>Product Group Key: Version
                    group key of product.</p>
                </li>

                <li>
                  <p>Related Product Group
                    Key</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Data Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1028 d399875e1043 d399875e1073 d399875e1100 d399875e1124 d399875e1167 d399875e1206 d399875e1239 d399875e1284 ">
              <p style="margin-bottom:0;">Project Item</p>
            </td>

            <td data-label="This object is to be used as a persistent cache. This object includes the following field: Cached Data Set: Identifies a Cached Data Set entry." class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1034 d399875e1049 d399875e1079 d399875e1106 d399875e1130 d399875e1173 d399875e1212 d399875e1245 d399875e1290 ">
              <p id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226763036640"><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226763036640"><!-- --></a>This object includes the following fields:</p>
              <ul>
                <li>
                  <p>Action</p>
                </li>

                <li>
                  <p>Root Item: Salesforce Id of the
                    root project item under which this project item belongs.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Data Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1028 d399875e1043 d399875e1073 d399875e1100 d399875e1124 d399875e1167 d399875e1206 d399875e1239 d399875e1284 ">
              <p style="margin-bottom:0;">Promotion</p>
            </td>

            <td data-label="This object is to be used as a persistent cache. This object includes the following field: Cached Data Set: Identifies a Cached Data Set entry." class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1034 d399875e1049 d399875e1079 d399875e1106 d399875e1130 d399875e1173 d399875e1212 d399875e1245 d399875e1290 ">
              <p>This object stores the definition of promotional pricing that can
                be made available to customers.</p>
              <p id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226763312034"><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226763312034"><!-- --></a>This object includes the following fields:</p>
              <ul>
                <li>
                  <p>Cpq Engine Hints: Defines
                    configurations used in the CPQ Engine and Digital Commerce.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Data Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1028 d399875e1043 d399875e1073 d399875e1100 d399875e1124 d399875e1167 d399875e1206 d399875e1239 d399875e1284 ">
              <p style="margin-bottom:0;">Promotion Item</p>
            </td>

            <td data-label="This object is to be used as a persistent cache. This object includes the following field: Cached Data Set: Identifies a Cached Data Set entry." class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1034 d399875e1049 d399875e1079 d399875e1106 d399875e1130 d399875e1173 d399875e1212 d399875e1245 d399875e1290 ">
              <p>This object represents the product or service that is applicable
                or automatically included for promotions.</p>
              <p id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226763757066"><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226763757066"><!-- --></a>This object includes the following fields:</p>
              <ul>
                <li>
                  <p>Context Product Group
                    Key</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Data Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1028 d399875e1043 d399875e1073 d399875e1100 d399875e1124 d399875e1167 d399875e1206 d399875e1239 d399875e1284 ">
              <p style="margin-bottom:0;">Quote</p>
            </td>

            <td data-label="This object is to be used as a persistent cache. This object includes the following field: Cached Data Set: Identifies a Cached Data Set entry." class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1034 d399875e1049 d399875e1079 d399875e1106 d399875e1130 d399875e1173 d399875e1212 d399875e1245 d399875e1290 ">
              <p id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226808106878"><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226808106878"><!-- --></a>This object includes the following fields:</p>
              <ul>
                <li>
                  <p>Parent Quote: Indicates if the
                    quote has a parent quote. Parent quote here also refers to a master
                    quote.</p>
                </li>

                <li>
                  <p>Quote Group: The group to which
                    the service point associated with this quote is linked.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Data Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1028 d399875e1043 d399875e1073 d399875e1100 d399875e1124 d399875e1167 d399875e1206 d399875e1239 d399875e1284 ">
              <p style="margin-bottom:0;">Quote Line Item</p>
            </td>

            <td data-label="This object is to be used as a persistent cache. This object includes the following field: Cached Data Set: Identifies a Cached Data Set entry." class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1034 d399875e1049 d399875e1079 d399875e1106 d399875e1130 d399875e1173 d399875e1212 d399875e1245 d399875e1290 ">
              <p id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226808554796"><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226808554796"><!-- --></a>This object includes the following fields:</p><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_itemizedlist-idm2663226808589644"><!-- --></a>
              <ul id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_itemizedlist-idm2663226808589644">
                <li>
                  <p>Product Group Key: Version
                    group key of product.</p>
                </li>

                <li>
                  <p>Product Hierarchy Group Key
                    Path: Stores the string resulting from replacing every
                    Product Id in the Product Hierarchy Path with its Version Group
                    key.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Data Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1028 d399875e1043 d399875e1073 d399875e1100 d399875e1124 d399875e1167 d399875e1206 d399875e1239 d399875e1284 ">
              <p style="margin-bottom:0;">Subscription</p>
            </td>

            <td data-label="This object is to be used as a persistent cache. This object includes the following field: Cached Data Set: Identifies a Cached Data Set entry." class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1034 d399875e1049 d399875e1079 d399875e1106 d399875e1130 d399875e1173 d399875e1212 d399875e1245 d399875e1290 ">
              <p id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226808749570"><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226808749570"><!-- --></a>This object includes the following fields:</p>
              <ul>
                <li>
                  <p>Old MSISDN: Stores the previous
                    phone number of the Subscription.</p>
                </li>

                <li>
                  <p>Service Identifier: Unique
                    identifier of the service used by the customer.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Data Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1028 d399875e1043 d399875e1073 d399875e1100 d399875e1124 d399875e1167 d399875e1206 d399875e1239 d399875e1284 ">
              <p style="margin-bottom:0;">Trailing Document Placeholder</p>
            </td>

            <td data-label="This object is to be used as a persistent cache. This object includes the following field: Cached Data Set: Identifies a Cached Data Set entry." class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1034 d399875e1049 d399875e1079 d399875e1106 d399875e1130 d399875e1173 d399875e1212 d399875e1245 d399875e1290 ">
              <p>This object tracks documents that are needed to make decisions
                about insurance related processes. For example, an application for life
                insurance may require one or more medical tests whose results must be
                submitted before underwriting can proceed. Trailing document
                placeholders can be tracked for quotes, applications, policies, claims
                or cases.</p>
              <p>This object includes the following fields:</p>
              <ul>
                <li>
                  <p>Involved Property</p>
                </li>

                <li>
                  <p>Involved Injury</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Vlocity Data Store" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1028 d399875e1043 d399875e1073 d399875e1100 d399875e1124 d399875e1167 d399875e1206 d399875e1239 d399875e1284 ">
              <p style="margin-bottom:0;">Vlocity Attachment</p>
            </td>

            <td data-label="This object is to be used as a persistent cache. This object includes the following field: Cached Data Set: Identifies a Cached Data Set entry." class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e1034 d399875e1049 d399875e1079 d399875e1106 d399875e1130 d399875e1173 d399875e1212 d399875e1245 d399875e1290 ">
              <p>This object represents a link to content that is either stored as
                an attachment in Salesforce or as web content in any URL-addressable
                content store.</p>
              <p id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226809245340"><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663226809245340"><!-- --></a>This object includes the following fields:</p><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_itemizedlist-idm2663226809303968"><!-- --></a>
              <ul id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_itemizedlist-idm2663226809303968">
                <li>
                  <p>Product Group Key: Version
                    group key of product.</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

We added descriptions to these fields:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e2059">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d399875e2065">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e2059 ">
              <p style="margin-bottom:0;">Vlocity Action</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e2065 ">
              <p id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663227289176374"><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663227289176374"><!-- --></a>This object includes the following fields:</p>
              <ul>
                <li>
                  <p>Execution Sequence: Determines
                    the order in which Vlocity Actions are executed during a state
                    transition.</p>
                </li>

                <li>
                  <p>Invocation Method Input: Input
                    parameter that is passed on toInvokeMethodName__c at runtime.</p>
                </li>

                <li>
                  <p>IsStateDefaultAction: Indicates
                    if this is a default action. During a state transition, by default,
                    only default actions are executed.</p>
                </li>

                <li>
                  <p>Vlocity State Model Version:
                    The Vlocity State Model Version to which this Vlocity Action is
                    specific.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e2059 ">
              <p style="margin-bottom:0;">Vlocity State Model Version</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e2065 ">
              <p id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663227289863770"><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663227289863770"><!-- --></a>This object includes the following fields:</p>
              <ul>
                <li>
                  <p>Additional Objects: Write
                    conditions and the relationship field to
                    StateModel__c.ObjectAPIName__c. This is used to pull data from the
                    parent to all applicable child objects.</p>
                </li>

                <li>
                  <p>On Creation Action: The action
                    executed when an object record for which the state model is set up
                    gets created.</p>
                </li>

                <li>
                  <p>Rule Evaluation Class Name: The
                    custom Apex class for evaluating Vlocity State Transition
                    Rules.</p>
                </li>

                <li>
                  <p>Rule Evaluation Method Name:
                    The method in the custom Apex class for evaluating Vlocity State
                    Transition Rules.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e2059 ">
              <p style="margin-bottom:0;">Vlocity State Transition</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e2065 ">
              <p>This object represents a state transition allowed within a given
                version of a Vlocity State Model. Master-detail child object of Vlocity
                State Model Version.</p>
              <p id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663227291392612"><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663227291392612"><!-- --></a>This object includes the following fields:</p><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_itemizedlist-idm2663227291569094"><!-- --></a>
              <ul id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_itemizedlist-idm2663227291569094">
                <li>
                  <p>Alternate: A state to which an
                    object transitions if the state transition criteria is not met and
                    the primary state transition is unsuccessful.</p>
                </li>

                <li>
                  <p>Default Transition: Indicates
                    if ToState is the default transition from the FromState.</p>
                </li>

                <li>
                  <p>State Transition Completion
                    Criteria: Determines when the state transition happens.
                    For example, when the mode is set to AllTrue, the transition is
                    affected only when all rules defined for the transition pass.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e2059 ">
              <p style="margin-bottom:0;">Vlocity State Transition Rule</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d399875e2065 ">
              <p>This object stores the rules configured to be executed on an
                object state transition and the actions that get executed when the rules
                evaluate to true.</p>
              <p id="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663227290552106"><a name="insurance_data_model_updates_for_insurance_spring__21__uuid-1da9a518-2477-3da7-d8f0-1220444e813c_para-idm2663227290552106"><!-- --></a>This object includes the following fields:</p>
              <ul>
                <li>
                  <p>Active: Indicates if the rule
                    is active.</p>
                </li>

                <li>
                  <p>Conditions: Describes rule
                    conditions.</p>
                </li>

                <li>
                  <p>Execution Sequence: The rule
                    execution sequence.</p>
                </li>

                <li>
                  <p>False Action: This is an
                    optional action associated with the rule. If rule evaluation is
                    false, this action is executed.</p>
                </li>

                <li>
                  <p>True Action: This is an
                    optional action associated with the rule. If rule evaluation is
                    true, this action is executed.</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>