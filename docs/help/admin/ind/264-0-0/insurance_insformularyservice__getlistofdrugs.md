---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4e9dab8b831504092838faadf6e98c220db4f55407e19906ec87f8af814907f
title: InsFormularyService:getListOfDrugs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insformularyservice__getlistofdrugs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insformularyservice__getlistofdrugs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4d3893a50e14cacd81d6797b1263b44df080f0109af26db1770c8f2628dbcf6
description: Use this service to get a list of drugs within their effective marketing dates.
products:
  - Insurance
release: "264"
---
# InsFormularyService:getListOfDrugs

Use this service to get a list of drugs within their effective marketing dates.

Class: `InsFormularyService`

Method: `getListOfDrugs`

## How It Works

1. Goes to `Drug__c` for list of drugs.
2. Uses `MarketingStartDate__c` and `MarketingEndDate__c` for effective marketing date start and end points.
3. Returns list with `TradeName__c` and `GenericName__c` as per effective marketing date (`Date effectiveDate`).

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141035e102">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141035e108">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d141035e102 ">
              <p style="margin-bottom:0;">
                <code>effectiveMarketingDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d141035e108 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Marketing end and start dates for drugs,
                required for output list.</p>
            </td>

          </tr>
        </tbody>
      </table>