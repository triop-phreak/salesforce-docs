---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65ba09106e1f7d92334772fc3ece151a590a48e58f900a755d7cb945e2fde9fa
title: Data Model Updates for Insurance FSC Spring '23
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_data_model_updates_for_insurance_fsc_spring_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_data_model_updates_for_insurance_fsc_spring_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d50605f86ae6065c3d75aac585b8a08752bfe81d2e307523b6194f4ab90a0d0d
description: Explore the new data model object for this release.
products:
  - Insurance
release: "264"
---
# Data Model Updates for Insurance FSC Spring '23

Explore the new data model object for this release.

## New Data Model Object

We added this new object to the data model for this release:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d352934e44">
              <p style="margin-bottom:0;">New Data Model Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d352934e50">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="New Data Model Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d352934e44 ">
              <p style="margin-bottom:0;">Insurance Payment Schedule Entry Detail</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d352934e50 ">
              <p>Represents the details of an insurance policy payment schedule entry.</p>
              <p>This object includes these new
                fields:</p>
              <ul>
                <li>
                  <p>Entry Name: The name of the entry that is contributing to the payment schedule. </p>
                </li>

                <li>
                  <p>Fee Amount: The fee amount, such as coverage, asset, or participant that's part of the payment schedule entry.</p>
                </li>

                <li>
                  <p>Insurance Payment Schedule Entry: The Insurance Payment Schedule Entry associated with the Insurance Payment Schedule Entry Detail.</p>
                </li>

                <li>
                  <p>Insurance Policy: The Insurance Policy that's associated with the Insurance Payment Schedule Entry Detail.</p>
                </li>

                <li>
                  <p>Insurance Policy Asset: The Insurance Policy Asset associated with the Insurance Payment Schedule Entry Detail.</p>
                </li>

                <li>
                  <p>Insurance Policy Coverage: The Insurance Policy Coverage associated with the Insurance Payment Schedule Entry Detail.</p>
                </li>

                <li>
                  <p>Insurance Policy Participant: The Insurance Policy Participant associated with the Insurance Payment Schedule Entry Detail.</p>
                </li>

                <li>
                  <p>Premium Amount: The premium amount, such as coverage, asset, or participant that's part of the payment schedule entry.</p>
                </li>

                <li>
                  <p>Tax Amount: The tax amount, such as coverage, asset, or participant that's part of the payment schedule entry.</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>