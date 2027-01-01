---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c8357d93c70792944a03cd49295f3f56a8e49967d0f5f7ab55d5202aa5316b1
title: Coverages for Member-based Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_coverages_for_member-based_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_coverages_for_member-based_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ad68bca7f85c34a9f3a0a5b12e14289fc20a3787b2ce2ad76deac05be0bb991
description: The spec that models a coverage provided as part of an insurance or health product. The coverage spec defines the required and optional coverages on an insurance product.
products:
  - Insurance
release: "264"
---
# Coverages for Member-based Products

The spec that models a coverage provided as part of an insurance or health product. The coverage spec defines the required and optional coverages on an insurance product.

The member-based product has the coverage specs:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Medical Products">
      <caption>Medical Products</caption>
      <colgroup>
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d408946e49">Product Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d408946e52">Product Code</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d408946e55">Coverage Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d408946e58">Coverage Code</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d408946e61">Is Optional</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Product Name" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d408946e49 ">Medical Basic</td>

          <td data-label="Product Code" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d408946e52 ">MedicalBasic</td>

          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e55 ">Cost Coverage Medical</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e58 ">medCostCov</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e61 ">Required</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e55 ">Health Fund Info</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e58 ">medHealthFund</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e61 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Product Name" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d408946e49 ">Medical Silver</td>

          <td data-label="Product Code" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d408946e52 ">MedicalSilver</td>

          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e55 ">Cost Coverage Medical</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e58 ">medCostCov</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e61 ">Required</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e55 ">Health Fund Info</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e58 ">medHealthFund</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e61 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e55 ">Prescription Coverage</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e58 ">Prescription Coverage</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e61 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Product Name" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d408946e49 ">Medical Gold</td>

          <td data-label="Product Code" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d408946e52 ">MedicalGold</td>

          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e55 ">Cost Coverage Medical</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e58 ">medCostCov</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e61 ">Required</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e55 ">Deductibles and Maximums</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e58 ">medDedMax</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e61 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e55 ">Health Fund Info</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e58 ">medHealthFund</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e61 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e55 ">Prescription Coverage</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e58 ">medPresCov</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e61 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Product Name" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d408946e49 ">Medical Diamond</td>

          <td data-label="Product Code" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d408946e52 ">MedicalDiamond</td>

          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e55 ">Cost Coverage Medical</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e58 ">medCostCov</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e61 ">Required</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e55 ">Deductibles and Maximums</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e58 ">medDedMax</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e61 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e55 ">Health Fund Info</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e58 ">medHealthFund</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e61 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e55 ">Prescription Coverage</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e58 ">medPresCov</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e61 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e55 ">Annual Health Checkup</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e58 ">AnnualHealthCheckup</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e61 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Product Name" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d408946e49 ">Medical Platinum</td>

          <td data-label="Product Code" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d408946e52 ">MedicalPlatinum</td>

          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e55 ">Cost Coverage Medical</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e58 ">medCostCov</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e61 ">Required</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e55 ">Deductibles and Maximums</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e58 ">medDedMax</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e61 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e55 ">Deductibles and Maximums</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e58 ">medHealthFund</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e61 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e55 ">Prescription Coverage</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e58 ">medPresCov</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e61 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e55 ">Annual Health Checkup</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e58 ">AnnualHealthCheckup</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e61 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e55 ">MaternityCare</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e58 ">





            MaternityCare</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e61 ">Optional</td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Dental Products">
      <caption>Dental Products</caption>
      <colgroup>
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d408946e366">Product Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d408946e369">Product Code</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d408946e372">Coverage Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d408946e375">Coverage Code</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d408946e378">Is Optional</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Product Name" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d408946e366 ">Dental Basic</td>

          <td data-label="Product Code" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d408946e369 ">DentalBasic</td>

          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e372 ">Dental Base Benefits</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e375 ">dentalBaseBenefits</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e378 ">Required</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e372 ">Deductibles &amp; Maximums</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e375 ">dentalDedMax</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e378 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Product Name" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d408946e366 ">Dental Silver</td>

          <td data-label="Product Code" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d408946e369 ">DentalSilver</td>

          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e372 ">Dental Base Benefits</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e375 ">dentalBaseBenefits</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e378 ">Required</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e372 ">Deductibles &amp; Maximums</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e375 ">dentalDedMax</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e378 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e372 ">Orthodontia</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e375 ">dentalOrthodontia</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e378 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Product Name" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d408946e366 ">Dental Gold</td>

          <td data-label="Product Code" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d408946e369 ">DentalGold</td>

          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e372 ">Dental Base Benefits</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e375 ">dentalBaseBenefits</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e378 ">Required</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e372 ">Deductibles &amp; Maximums</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e375 ">dentalDedMax</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e378 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e372 ">Orthodontia</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e375 ">dentalOrthodontia</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e378 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e372 ">Implants</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e375 ">dentalImpants</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e378 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Product Name" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d408946e366 ">Dental Diamond</td>

          <td data-label="Product Code" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d408946e369 ">DentalDiamond</td>

          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e372 ">Dental Base Benefits</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e375 ">dentalBaseBenefits</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e378 ">Required</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e372 ">Deductibles &amp; Maximums</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e375 ">dentalDedMax</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e378 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e372 ">Orthodontia</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e375 ">dentalOrthodontia</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e378 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e372 ">Implants</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e375 ">dentalImpants</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e378 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e372 ">Dentures &amp; Aligners</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e375 ">DenturesAligners</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e378 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Product Name" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d408946e366 ">Dental Platinum</td>

          <td data-label="Product Code" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d408946e369 ">DentalPlatinum</td>

          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e372 ">Dental Base Benefits</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e375 ">dentalBaseBenefits</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e378 ">Required</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e372 ">Deductibles &amp; Maximums</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e375 ">dentalDedMax</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e378 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e372 ">Orthodontia</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e375 ">dentalOrthodontia</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e378 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e372 ">Implants</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e375 ">dentalImpants</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e378 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e372 ">Dentures &amp; Aligners</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e375 ">DenturesAligners</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e378 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e372 ">Extended Care</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e375 ">dentalExtendedCare</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e378 ">Optional</td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Vision Products">
      <caption>Vision Products</caption>
      <colgroup>
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d408946e683">Product Code</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d408946e686">Product Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d408946e689">Coverage Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d408946e692">Coverage Code</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d408946e695">Is Optional</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Product Code" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d408946e683 ">Vision Basic</td>

          <td data-label="Product Name" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d408946e686 ">VisionBasic</td>

          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e689 ">Routine Eye Exam</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e692 ">visionRoutineEyeExam</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e695 ">Required</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e689 ">Lenses</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e692 ">visionLenses</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e695 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Product Code" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d408946e683 ">Vision Silver</td>

          <td data-label="Product Name" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d408946e686 ">VisionSilver</td>

          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e689 ">Routine Eye Exam</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e692 ">visionRoutineEyeExam</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e695 ">Required</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e689 ">Lenses</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e692 ">visionLenses</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e695 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e689 ">Frames</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e692 ">visionFrames</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e695 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Product Code" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d408946e683 ">Vision Gold</td>

          <td data-label="Product Name" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d408946e686 ">VisionGold</td>

          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e689 ">Routine Eye Exam</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e692 ">visionRoutineEyeExam</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e695 ">Required</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e689 ">Lenses</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e692 ">visionLenses</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e695 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e689 ">Frames</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e692 ">visionFrames</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e695 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e689 ">Contact Lenses</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e692 ">visionContactLenses</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e695 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Product Code" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d408946e683 ">Vision Diamond</td>

          <td data-label="Product Name" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d408946e686 ">VisionDiamond</td>

          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e689 ">Routine Eye Exam</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e692 ">visionRoutineEyeExam</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e695 ">Required</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e689 ">Lenses</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e692 ">visionLenses</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e695 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e689 ">Frames</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e692 ">visionFrames</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e695 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e689 ">Contact Lenses</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e692 ">visionContactLenses</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e695 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e689 ">Eye Surgery</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e692 ">EyeSurgery</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e695 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Product Code" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d408946e683 ">Vision Platinum</td>

          <td data-label="Product Name" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d408946e686 ">VisionPlatinum</td>

          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e689 ">Routine Eye Exam</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e692 ">visionRoutineEyeExam</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e695 ">Required</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e689 ">Lenses</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e692 ">visionLenses</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e695 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e689 ">Frames</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e692 ">visionFrames</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e695 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e689 ">Contact Lenses</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e692 ">visionContactLenses</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e695 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e689 ">Eye Surgery</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e692 ">EyeSurgery</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e695 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e689 ">LASIK</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e692 ">LASIK</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e695 ">Optional</td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Critical Illness">
      <caption>Critical Illness</caption>
      <colgroup>
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d408946e1000">Product Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d408946e1003">Product Code</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d408946e1006">Coverage Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d408946e1009">Coverage Code</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d408946e1012">Is Optional</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Product Name" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d408946e1000 ">Critical Illness Basic</td>

          <td data-label="Product Code" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d408946e1003 ">CriticalIllnessBasic</td>

          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1006 ">Critical Illness Base Benefits</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1009 ">ciBaseBenefits</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1012 ">Required</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1006 ">Wellness/Health Screening</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1009 ">ciWellnessScreen</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1012 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Product Name" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d408946e1000 ">Critical Illness Silver</td>

          <td data-label="Product Code" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d408946e1003 ">CriticalIllnessSilver</td>

          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1006 ">Critical Illness Base Benefits</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1009 ">ciBaseBenefits</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1012 ">Required</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1006 ">Wellness/Health Screening</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1009 ">ciWellnessScreen</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1012 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1006 ">Transitional Care Benefits</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1009 ">ciTransCareBenefits</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1012 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Product Name" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d408946e1000 ">Critical Illness Gold</td>

          <td data-label="Product Code" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d408946e1003 ">CriticalIllnessGold</td>

          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1006 ">Critical Illness Base Benefits</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1009 ">ciBaseBenefits</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1012 ">Required</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1006 ">Wellness/Health Screening</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1009 ">ciWellnessScreen</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1012 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1006 ">Transitional Care Benefits</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1009 ">ciTransCareBenefits</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1012 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1006 ">Neurological Benefits</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1009 ">ciNeuroBenefits</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1012 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Product Name" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d408946e1000 ">Critical Illness Diamond</td>

          <td data-label="Product Code" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d408946e1003 ">CriticalIllnessDiamond</td>

          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1006 ">Critical Illness Base Benefits</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1009 ">ciBaseBenefits</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1012 ">Required</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1006 ">Wellness/Health Screening</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1009 ">ciWellnessScreen</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1012 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1006 ">Transitional Care Benefits</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1009 ">ciTransCareBenefits</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1012 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1006 ">Neurological Benefits</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1009 ">ciNeuroBenefits</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1012 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1006 ">Travel Benefits Package</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1009 ">ciTravelBenefits</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1012 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Product Name" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d408946e1000 ">Critical Illness Platinum</td>

          <td data-label="Product Code" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d408946e1003 ">CriticalIllnessPlatinum</td>

          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1006 ">Critical Illness Base Benefits</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1009 ">ciBaseBenefits</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1012 ">Required</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1006 ">Wellness/Health Screening</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1009 ">ciWellnessScreen</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1012 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1006 ">Transitional Care Benefits</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1009 ">ciTransCareBenefits</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1012 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1006 ">Neurological Benefits</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1009 ">ciNeuroBenefits</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1012 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1006 ">Travel Benefits Package</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1009 ">ciTravelBenefits</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1012 ">Optional</td>

        </tr>
        <tr class="">
          <td data-label="Coverage Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1006 ">Extended Cancer</td>

          <td data-label="Coverage Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1009 ">ciExtendedCancer</td>

          <td data-label="Is Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d408946e1012 ">Optional</td>

        </tr>
      </tbody>
    </table>