---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 819fd2119cb13da94f221a648ee36a14faf7e474c09c92473ab8cad6b93ab6f5
title: Plan Benefits Sample Information
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_product_model_sample_benefits_information.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_product_model_sample_benefits_information.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2599a389fb96811c7966e209e33aaed8821585ca08d561749b255a801b76896
description: Use the plan benefits information to model the medical, dental, and vision coverage products under the Employee Benefits root product.
products:
  - Insurance
release: "264"
---
# Plan Benefits Sample Information

Use the plan benefits information to model the medical, dental, and vision coverage products under the Employee Benefits root product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Expereince</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

## Medical Coverage Product

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d215441e80">Product Component group (sequence)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d215441e83">product classification</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d215441e86">product classification Attributes</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d215441e89">benefit product (sequence)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d215441e92">attribute definitions (datatype) (sequence)</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product Component group (sequence)" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d215441e80 ">General Plan Information (1)</td>

            <td data-label="product classification" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d215441e83 ">Annual Deductable</td>

            <td data-label="product classification Attributes" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d215441e86 ">Deductible</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e89 ">Annual Deductible/Individual (1)</td>

            <td data-label="attribute definitions (datatype) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e92 ">Deductible ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e89 ">Annual Deductible/Family (2)</td>

            <td data-label="attribute definitions (datatype) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e92 ">Deductible ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="product classification" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d215441e83 ">Annual Plan Max</td>

            <td data-label="product classification Attributes" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d215441e86 ">Annual Maximum</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e89 ">Annual Plan Maximum (3)</td>

            <td data-label="attribute definitions (datatype) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e92 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e89 ">&nbsp;</td>

            <td data-label="attribute definitions (datatype) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e92 ">Annual Maximum ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="product classification" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d215441e83 ">Reasonable Customary Percentile</td>

            <td data-label="product classification Attributes" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d215441e86 ">Percentile</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e89 ">Reasonable &amp; Customary Percentile (4)</td>

            <td data-label="attribute definitions (datatype) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e92 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e89 ">&nbsp;</td>

            <td data-label="attribute definitions (datatype) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e92 ">Percentile (Picklist)</td>

          </tr>
          <tr class="">
            <td data-label="product classification" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d215441e83 ">Waiting Period</td>

            <td data-label="product classification Attributes" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d215441e86 ">Penalty</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e89 ">Waiting Period (5)</td>

            <td data-label="attribute definitions (datatype) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e92 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e89 ">&nbsp;</td>

            <td data-label="attribute definitions (datatype) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e92 ">Penalty (Picklist) (1)</td>

          </tr>
          <tr class="">
            <td data-label="Product Component group (sequence)" class="slds-cell-wrap" rowspan="12" style="vertical-align:top;" headers="d215441e80 ">Diagnostic and Preventitive Services (2)</td>

            <td data-label="product classification" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d215441e83 ">Preventitive Services</td>

            <td data-label="product classification Attributes" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d215441e86 ">Benefit Maximum</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e89 ">Preventitive Services (1)</td>

            <td data-label="attribute definitions (datatype) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e92 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e89 ">&nbsp;</td>

            <td data-label="attribute definitions (datatype) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e92 ">Benefit Maximum (%) (1)</td>

          </tr>
          <tr class="">
            <td data-label="product classification" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d215441e83 ">Basic Major Services</td>

            <td data-label="product classification Attributes" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d215441e86 ">Benefit Maximum, Coinsurance</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e89 ">Basic Services (2)</td>

            <td data-label="attribute definitions (datatype) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e92 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e89 ">&nbsp;</td>

            <td data-label="attribute definitions (datatype) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e92 ">Benefit Maximum (%) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e89 ">&nbsp;</td>

            <td data-label="attribute definitions (datatype) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e92 ">Coinsurance (%) (2)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e89 ">Major Services (3)</td>

            <td data-label="attribute definitions (datatype) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e92 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e89 ">&nbsp;</td>

            <td data-label="attribute definitions (datatype) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e92 ">Benefit Maximum (%) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e89 ">&nbsp;</td>

            <td data-label="attribute definitions (datatype) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e92 ">Coinsurance (%) (2)</td>

          </tr>
          <tr class="">
            <td data-label="product classification" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d215441e83 ">Endodontic</td>

            <td data-label="product classification Attributes" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d215441e86 ">Benefit Maximum</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e89 ">Endodontic Treatment (4)</td>

            <td data-label="attribute definitions (datatype) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e92 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e89 ">&nbsp;</td>

            <td data-label="attribute definitions (datatype) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e92 ">Benefit Maximum (%) (1)</td>

          </tr>
          <tr class="">
            <td data-label="product classification" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d215441e83 ">Periodontic</td>

            <td data-label="product classification Attributes" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d215441e86 ">Benefit Maximum</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e89 ">Periodontic Treatment (5)</td>

            <td data-label="attribute definitions (datatype) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e92 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e89 ">&nbsp;</td>

            <td data-label="attribute definitions (datatype) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e92 ">Benefit Maximum (%) (1)</td>

          </tr>
          <tr class="">
            <td data-label="Product Component group (sequence)" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d215441e80 ">Orthodontia Services (3)</td>

            <td data-label="product classification" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d215441e83 ">Orthodontia</td>

            <td data-label="product classification Attributes" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d215441e86 ">Benefit Maximum, Covered Members</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e89 ">Orthodontia Services (1)</td>

            <td data-label="attribute definitions (datatype) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e92 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e89 ">&nbsp;</td>

            <td data-label="attribute definitions (datatype) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e92 ">Benefit Maximum (%) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e89 ">&nbsp;</td>

            <td data-label="attribute definitions (datatype) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e92 ">Covered Members (Picklist) (2)</td>

          </tr>
          <tr class="">
            <td data-label="product classification" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d215441e83 ">Lifetime Plan Max</td>

            <td data-label="product classification Attributes" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d215441e86 ">Annual Maximum</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e89 ">Lifetime Plan Maximum (2)</td>

            <td data-label="attribute definitions (datatype) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e92 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e89 ">&nbsp;</td>

            <td data-label="attribute definitions (datatype) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e92 ">Annual Maximum ($) (1)</td>

          </tr>
        </tbody>
      </table>

## Dental Coverage Product

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20.198019801980198%">
          <col style="width:19.801980198019802%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d215441e400">Product Component group (Sequence)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d215441e403">product classification</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d215441e406">product classification attributes</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d215441e409">benefit product (sequence)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d215441e412">Attribute definitions (data type) (sequence)</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product Component group (Sequence)" class="slds-cell-wrap" rowspan="12" style="vertical-align:top;" headers="d215441e400 ">General Plan Information (1)</td>

            <td data-label="product classification" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d215441e403 ">Exam and Materials</td>

            <td data-label="product classification attributes" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d215441e406 ">Copay, Benefit Frequency</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e409 ">Exam</td>

            <td data-label="Attribute definitions (data type) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e412 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e409 ">&nbsp;</td>

            <td data-label="Attribute definitions (data type) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e412 ">Copay ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e409 ">&nbsp;</td>

            <td data-label="Attribute definitions (data type) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e412 ">Benefit Frequency (Picklist) (2)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e409 ">Materials</td>

            <td data-label="Attribute definitions (data type) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e412 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e409 ">&nbsp;</td>

            <td data-label="Attribute definitions (data type) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e412 ">Copay ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e409 ">&nbsp;</td>

            <td data-label="Attribute definitions (data type) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e412 ">Benefit Frequency (Picklist) (2)</td>

          </tr>
          <tr class="">
            <td data-label="product classification" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d215441e403 ">Lenses Frames and Contacts</td>

            <td data-label="product classification attributes" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d215441e406 ">Benefit Frequency</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e409 ">Lenses</td>

            <td data-label="Attribute definitions (data type) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e412 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e409 ">&nbsp;</td>

            <td data-label="Attribute definitions (data type) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e412 ">Benefit Frequency (Picklist) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e409 ">Frames</td>

            <td data-label="Attribute definitions (data type) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e412 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e409 ">&nbsp;</td>

            <td data-label="Attribute definitions (data type) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e412 ">Benefit Frequency (Picklist) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e409 ">Contacts</td>

            <td data-label="Attribute definitions (data type) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e412 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e409 ">&nbsp;</td>

            <td data-label="Attribute definitions (data type) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e412 ">Benefit Frequency (Picklist) (1)</td>

          </tr>
          <tr class="">
            <td data-label="Product Component group (Sequence)" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d215441e400 ">Covered Services - Lenses (2)</td>

            <td data-label="product classification" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d215441e403 ">Single Bi Tri Focal Lenses</td>

            <td data-label="product classification attributes" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d215441e406 ">Benefit Maximum, Reimbursed Upto</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e409 ">Single Vision Lens</td>

            <td data-label="Attribute definitions (data type) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e412 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e409 ">&nbsp;</td>

            <td data-label="Attribute definitions (data type) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e412 ">Benefit Maximum (%) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e409 ">&nbsp;</td>

            <td data-label="Attribute definitions (data type) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e412 ">Reimbursed Upto ($) (2)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e409 ">Bifocal</td>

            <td data-label="Attribute definitions (data type) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e412 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e409 ">&nbsp;</td>

            <td data-label="Attribute definitions (data type) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e412 ">Benefit Maximum (%) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e409 ">&nbsp;</td>

            <td data-label="Attribute definitions (data type) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e412 ">Reimbursed Upto ($) (2)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e409 ">Trifocal</td>

            <td data-label="Attribute definitions (data type) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e412 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e409 ">&nbsp;</td>

            <td data-label="Attribute definitions (data type) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e412 ">Benefit Maximum (%) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e409 ">&nbsp;</td>

            <td data-label="Attribute definitions (data type) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e412 ">Reimbursed Upto ($) (2)</td>

          </tr>
          <tr class="">
            <td data-label="Product Component group (Sequence)" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d215441e400 ">Covered Services - Contacts (3)</td>

            <td data-label="product classification" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d215441e403 ">Effective</td>

            <td data-label="product classification attributes" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d215441e406 ">Reimbursed Upto, Copay Waiver, In-network limitations</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e409 ">Effective </td>

            <td data-label="Attribute definitions (data type) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e412 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e409 ">&nbsp;</td>

            <td data-label="Attribute definitions (data type) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e412 ">Reimbursed Upto ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e409 ">&nbsp;</td>

            <td data-label="Attribute definitions (data type) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e412 ">Copay Waiver (Picklist) 2</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e409 ">&nbsp;</td>

            <td data-label="Attribute definitions (data type) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e412 ">In-network Limitations (Picklist) (2)</td>

          </tr>
          <tr class="">
            <td data-label="Product Component group (Sequence)" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d215441e400 ">Covered Services - Frames (4)</td>

            <td data-label="product classification" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d215441e403 ">Frames</td>

            <td data-label="product classification attributes" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d215441e406 ">Reimbursed Upto, Copay Waiver, In-network limitations</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e409 ">Frames</td>

            <td data-label="Attribute definitions (data type) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e412 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e409 ">&nbsp;</td>

            <td data-label="Attribute definitions (data type) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e412 ">Reimbursed Upto ($) (1) </td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e409 ">&nbsp;</td>

            <td data-label="Attribute definitions (data type) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e412 ">Copay Waiver (2)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e409 ">&nbsp;</td>

            <td data-label="Attribute definitions (data type) (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e412 ">In-network limitations (Picklist) (2)</td>

          </tr>
        </tbody>
      </table>

## Vision Coverage Product

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d215441e722">Product Component group (Sequence)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d215441e725">product classification</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d215441e728">product classification Attributes</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d215441e731">benefit product (sequence)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d215441e734">Attribute definitions (Datatype) (Sequence)</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product Component group (Sequence)" class="slds-cell-wrap" rowspan="22" style="vertical-align:top;" headers="d215441e722 ">General Plan Information (1)</td>

            <td data-label="product classification" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d215441e725 ">Annual Deductible</td>

            <td data-label="product classification Attributes" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d215441e728 ">Deductible</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">Annual Deductible/ Individual (1)</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Deductible ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">Annual Deductible/ Family (2)</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Deductible ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="product classification" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d215441e725 ">OOP Limit</td>

            <td data-label="product classification Attributes" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d215441e728 ">OOP Max</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">Annual Out-of-Pocket Limit/Individual (3)</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">OOP Max ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">Annual Out-of-Pocket Limit/Family (4)</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">OOP Max ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="product classification" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d215441e725 ">Office Visit PCP</td>

            <td data-label="product classification Attributes" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d215441e728 ">Copay,Coinsurance,Deductible Waiver</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">Office Visit | PCP (5)</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Copay ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Coninsurance (%) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Deductible Waiver (Picklist) 2</td>

          </tr>
          <tr class="">
            <td data-label="product classification" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d215441e725 ">Office Visit Spec Virt</td>

            <td data-label="product classification Attributes" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d215441e728 ">Copay,Coinsurance,Deductible Waiver,Notes</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">Office Visit | Specialist (6)</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Copay ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Coninsurance (%) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Deductible Waiver (Picklist) (2)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Notes (Text) (3)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">Office Visit | Virtual (7)</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Copay ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Coninsurance (%) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Deductible Waiver (Picklist) (2)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Notes (Text) (3)</td>

          </tr>
          <tr class="">
            <td data-label="Product Component group (Sequence)" class="slds-cell-wrap" rowspan="23" style="vertical-align:top;" headers="d215441e722 ">Outpatient Services (2)</td>

            <td data-label="product classification" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d215441e725 ">Preventive Care</td>

            <td data-label="product classification Attributes" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d215441e728 ">Copay,Coinsurance,Deductible Waiver</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">Preventive Care (1)</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Copay ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Coninsurance (%) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Deductible Waiver (Picklist) (2)</td>

          </tr>
          <tr class="">
            <td data-label="product classification" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d215441e725 ">Inpatient Outpatient</td>

            <td data-label="product classification Attributes" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d215441e728 ">Copay,Coinsurance</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">Inpatient Hospital (2)</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Copay ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Coninsurance (%) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">Outpatient Surgery (3)</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Copay ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Coninsurance (%) (1)</td>

          </tr>
          <tr class="">
            <td data-label="product classification" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d215441e725 ">Emergency Room</td>

            <td data-label="product classification Attributes" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d215441e728 ">Copay,Coinsurance,Emergency Room Copay Waived</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">Emergency Room (4)</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Copay ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Coninsurance (%) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Emergency Room Copay Waived (Picklist) (2)</td>

          </tr>
          <tr class="">
            <td data-label="product classification" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d215441e725 ">Urgent Care_Imaging</td>

            <td data-label="product classification Attributes" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d215441e728 ">Copay (with subsequent Coinsurance),Coinsurance</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">Urgent Care (5)</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Copay (with subsequent Coinsurance) ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Coinsurance (%) (2)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">Lab + Imaging (6)</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Copay (with subsequent Coinsurance) ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Coinsurance (%) (2)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">Complex Imaging (7)</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Copay (with subsequent Coinsurance) ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Coinsurance (%) (2)</td>

          </tr>
          <tr class="">
            <td data-label="Product Component group (Sequence)" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d215441e722 ">Chiropractic Services (3)</td>

            <td data-label="product classification" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d215441e725 ">Chiropractic Care</td>

            <td data-label="product classification Attributes" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d215441e728 ">Copay,Coinsurance,Visit Limit,Currency Limit</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">Chiropractic Care (1)</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Copay ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Coinsurance (%) (2)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Visit Limit (Number) (3)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Currency Limit ($) (3)</td>

          </tr>
          <tr class="">
            <td data-label="product classification" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d215441e725 ">Acupuncture</td>

            <td data-label="product classification Attributes" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d215441e728 ">Visit Limit,Currency Limit</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">Acupuncture (2)</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Visit Limit (Number) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Currency Limit ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="Product Component group (Sequence)" class="slds-cell-wrap" rowspan="38" style="vertical-align:top;" headers="d215441e722 ">Prescription Drugs (4)</td>

            <td data-label="product classification" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e725 ">&nbsp;</td>

            <td data-label="product classification Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e728 ">&nbsp;</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="product classification" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d215441e725 ">Rx Deductible Individual</td>

            <td data-label="product classification Attributes" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d215441e728 ">Not Applicable,Deductible</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">Rx Deductible | Individual (1)</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Deductible ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Not Applicable (Picklist) (1)</td>

          </tr>
          <tr class="">
            <td data-label="product classification" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d215441e725 ">Rx Retail Generic</td>

            <td data-label="product classification Attributes" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d215441e728 ">Copay,Copay Min,Copay Max,Coinsurance,Deductible Waiver,Notes</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">Rx Retail | Generic (2)</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Copay ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Copay Min ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Copay Max ($) (2)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Coinsurance (%) (2)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Deductible Waiver (Picklist) (3)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Notes (Text) (3)</td>

          </tr>
          <tr class="">
            <td data-label="product classification" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d215441e725 ">Rx Retail Preferred Generic</td>

            <td data-label="product classification Attributes" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d215441e728 ">CopayCopay MaxCopay MinCoinsuranceDeductible WaiverNotes</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">Rx Retail | Preferred Generic (3)</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Copay ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Coinsurance (%) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Deductible Waiver (Picklist) (2)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Notes (Text) (2)</td>

          </tr>
          <tr class="">
            <td data-label="product classification" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d215441e725 ">Rx High Cost Gen Preferred</td>

            <td data-label="product classification Attributes" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d215441e728 ">Copay,Copay Min,Copay Max,Coinsurance</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">Rx Retail | High-cost Generic (4)</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Copay ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Coinsurance ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Copay Min ($) (2)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Copay Max (%) (3)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">Rx Retail | Preferred Brand (5)</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Copay ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Copay Min ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Copay Max ($) (2)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Coinsurance (%) (3)</td>

          </tr>
          <tr class="">
            <td data-label="product classification" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d215441e725 ">Rx Retail Non-preferred Brand</td>

            <td data-label="product classification Attributes" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d215441e728 ">Copay,Copay Min,Copay Max,Coinsurance,Deductible Waiver,Notes</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">Rx Retail | Non-preferred Brand (6)</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Copay ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Copay Min ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Copay Max ($) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Coinsurance (%) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Deductible Waiver (Picklist) (2)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Notes (Text) (2)</td>

          </tr>
          <tr class="">
            <td data-label="product classification" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d215441e725 ">Rx Mail-order</td>

            <td data-label="product classification Attributes" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d215441e728 ">Retail Copay Multiplier,Retail Copay Multiplier with
              Coinsurance,Coinsurance,Notes</td>

            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">Rx Mail-order (7)</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Retail Copay Multiplier (Picklist) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Retail Copay Multiplier with Coinsurance (Picklist) (1)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Coinsurance (%) (2)</td>

          </tr>
          <tr class="">
            <td data-label="benefit product (sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e731 ">&nbsp;</td>

            <td data-label="Attribute definitions (Datatype) (Sequence)" class="slds-cell-wrap" style="vertical-align:top;" headers="d215441e734 ">Notes (Text) (2)</td>

          </tr>
        </tbody>
      </table>