---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59146321b2bd4d90f19619b517738aa0a94c2b84f1bc76afc6d114a7ab3e1aaf
title: Logical Operators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_security_datasets_predicate_operatorslogical.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_security_datasets_predicate_operatorslogical.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2038e995070e36a32546337059318f1985e6c0c13e5d52e83d2aec53bebe912f
description: Logical operators return true or false.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Logical Operators

Logical operators return true or false.

CRM Analytics supports the following logical operators.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88341e31">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88341e33">Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88341e35">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88341e31 ">&amp;&amp;</td>
            <td data-label="Name" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88341e33 ">Logical AND</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88341e35 ">
              <p dir="ltr">True if both operands are true.</p>
              <p dir="ltr">Example predicate expression:</p>
              <p style="margin-bottom:0;" dir="ltr">'Stage Name' == "Closed Won" &amp;&amp; 'isDeleted' !=
                "False"</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Operator" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88341e31 ">||</td>
            <td data-label="Name" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88341e33 ">Logical OR</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d88341e35 ">
              <p dir="ltr">True if either operand is true.</p>
              <p dir="ltr">Example predicate expression:</p>
              <p style="margin-bottom:0;" dir="ltr">'Expected_Revenue' &gt; 4000 || 'Stage Name' == "Closed
                Won"</p>
            </td>
          </tr>
        </tbody>
      </table>