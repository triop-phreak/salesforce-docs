---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 26faeb68727be7e6c60b120eff7d3cd697ba6eb4423de1cc806adb8660f3e25a
title: ConnectApi.ChangeItemFeeTaxInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_change_item_fee_tax.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_change_item_fee_tax.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3d826829b4a47b34e348fe7e436cfe59e6dfaca04c7e89acf20e634c0532b70
description: Input representation of taxes associated with a change item fee.
---
# ConnectApi.ChangeItemFeeTaxInputRepresentation

Input representation of taxes associated with a change item fee.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d598055e26">Property</th>
              <th class="featureTableHeader vertical-align-top " id="d598055e28">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d598055e30">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d598055e32">Required or Optional</th>
              <th class="featureTableHeader vertical-align-top " id="d598055e34">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d598055e26 d598055e34" data-title="Property"><samp class="codeph apex_code">amount</samp></td>
              <td class="entry" headers="d598055e28" data-title="Type">Double</td>
              <td class="entry" headers="d598055e30" data-title="Description"><span class="ph" id="amount"><a name="amount"><!-- --></a>Tax amount of the change item fee.</span></td>
              <td class="entry" headers="d598055e32" data-title="Required or Optional">Required</td>
              <td class="entry" headers="d598055e26 d598055e34" data-title="Property">63.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d598055e26 d598055e34" data-title="Property"><samp class="codeph apex_code">description</samp></td>
              <td class="entry" headers="d598055e28" data-title="Type">String</td>
              <td class="entry" headers="d598055e30" data-title="Description"><span class="ph" id="description"><a name="description"><!-- --></a>Description of the change item fee.</span></td>
              <td class="entry" headers="d598055e32" data-title="Required or Optional">Required</td>
              <td class="entry" headers="d598055e26 d598055e34" data-title="Property">63.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d598055e26 d598055e34" data-title="Property"><samp class="codeph apex_code">rate</samp></td>
              <td class="entry" headers="d598055e28" data-title="Type">Double</td>
              <td class="entry" headers="d598055e30" data-title="Description"><span class="ph" id="rate"><a name="rate"><!-- --></a>Tax rate for the change item fee.</span></td>
              <td class="entry" headers="d598055e32" data-title="Required or Optional">Required</td>
              <td class="entry" headers="d598055e26 d598055e34" data-title="Property">63.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d598055e26 d598055e34" data-title="Property"><samp class="codeph apex_code">taxEffectiveDate</samp></td>
              <td class="entry" headers="d598055e28" data-title="Type">String</td>
              <td class="entry" headers="d598055e30" data-title="Description"><span class="ph" id="taxEffectiveDate"><a name="taxEffectiveDate"><!-- --></a>Effective date for the tax.</span></td>
              <td class="entry" headers="d598055e32" data-title="Required or Optional">Required</td>
              <td class="entry" headers="d598055e26 d598055e34" data-title="Property">63.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d598055e26 d598055e34" data-title="Property"><samp class="codeph apex_code">type</samp></td>
              <td class="entry" headers="d598055e28" data-title="Type">String</td>
              <td class="entry" headers="d598055e30" data-title="Description">
                <span class="ph" id="type"><a name="type"><!-- --></a>Describes how the fee amount is calculated. Valid values are:</span><a name="ul_mzz_yhm_pdc"><!-- --></a>
                <ul class="ul bulletList" id="ul_mzz_yhm_pdc">
                  <li class="li"><samp class="codeph apex_code">Actual</samp></li>

                  <li class="li"><samp class="codeph apex_code">Estimated</samp></li>

                </ul>
              </td>
              <td class="entry" headers="d598055e32" data-title="Required or Optional">Required</td>
              <td class="entry" headers="d598055e26 d598055e34" data-title="Property">63.0</td>
            </tr>
          </tbody>
        </table>