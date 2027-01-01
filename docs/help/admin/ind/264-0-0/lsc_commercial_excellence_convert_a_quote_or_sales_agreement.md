---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 718345b3dc161cea86fc378b74ed241b10a9e88f3a7d812fe877920477a9a7c1
title: Convert a Quote or Sales Agreement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_commercial_excellence_convert_a_quote_or_sales_agreement.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_commercial_excellence_convert_a_quote_or_sales_agreement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12199ecaceeea7a691a7ae96bde604335d6c19ee64b0d02ae0b305dbb981af8c
description: Quickly convert quotes to sales agreements or sales agreements to quotes.
products:
  - Life Sciences
release: "264"
---
# Convert a Quote or Sales Agreement

Quickly convert quotes to sales agreements or sales agreements to quotes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or
                Health Cloud </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d117625e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117625e66 ">To initiate the record conversion:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117625e66 ">
              <p>Manage Flows</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Run Flows</p>
            </td>

          </tr>
        </tbody>
      </table>

To convert a quote to a sales agreement, use the Convert to Sales Agreement quick action on the Quote record page. Or, to convert a sales agreement to a quote, use the Convert to Quote quick action on the Sales Agreement record page. The quick actions launch the Convert Record screen flow. The flow prefills values from fields that are mapped in the SalesAgreementQuotesConversion context definition and that have values on the source objects. Enter missing data or update the values of prefilled fields, and then click Next.

A bell notification lets you know when the record conversion is complete.

#### See Also

- [Verify Context Definition Mapping](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_commercial_excellence_verify_context_definition_mapping.htm&release=264.0.0&type=5 "Context definitions ensure efficient data mapping at every step of the process. The Convert Record flow uses a custom definition to map field relationships between records.")