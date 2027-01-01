---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47cb7a960bc88e9ee8358191a3df0a9e3bc92004f7ba366cf17046c8e4494ea1
title: InsCensusService:cloneCensus
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservice__clonecensus.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservice__clonecensus.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 867fc67c1d0860f2b1df3d617126883d67f0dc7ed779a2d14c58f8ac4d48644c
description: Use this service to clone a census and all the census members.
products:
  - Insurance
release: "264"
---
# InsCensusService:cloneCensus

Use this service to clone a census and all the census members.

Class: `InsCensusService`

Method: `cloneCensus`

## How It Works

The service clones a given census, to one of four possible types, and returns a `clonedObjectId` for the clone.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50527e69">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50527e75">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d50527e69 ">
              <p style="margin-bottom:0;">
                <code>censusId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50527e75 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Id of the census to deep clone.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d50527e69 ">
              <p style="margin-bottom:0;">
                <code>type</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d50527e75 ">
              <p>Required.</p>
              <p>New census type for the cloned
                census:</p>
              <p style="margin-bottom:0;">System, Quote, Enrollment, or Group.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service does not take an input JSON.

## Output JSON

The service does not return an output JSON.