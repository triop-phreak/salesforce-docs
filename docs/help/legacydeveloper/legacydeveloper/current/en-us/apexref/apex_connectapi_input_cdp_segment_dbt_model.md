---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: d80f0579807c5054766c94e8bbd9924ba251ba76c049d164a0d46ea5a13f6de1
title: ConnectApi.CdpSegmentDbtModelInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_cdp_segment_dbt_model.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cdp_segment_dbt_model.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 093c1895049c3929218b8e34449101bd00225434decd8c513f012316c8bc943d
description: Segment dbt model input.
---
# ConnectApi.CdpSegmentDbtModelInput

Segment dbt model input.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d595410e28">Property</th>

              <th class="featureTableHeader vertical-align-top " id="d595410e31">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d595410e34">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d595410e37">Required or Optional</th>

              <th class="featureTableHeader vertical-align-top " id="d595410e40">Available Version</th>

            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d595410e28 d595410e40" data-title="Property"><samp class="codeph apex_code">name</samp></td>
              <td class="entry" headers="d595410e31" data-title="Type">String</td>
              <td class="entry" headers="d595410e34" data-title="Description"><span class="ph" id="name"><a name="name"><!-- --></a>Dbt model name.</span></td>
              <td class="entry" headers="d595410e37" data-title="Required or Optional">Required</td>
              <td class="entry" headers="d595410e28 d595410e40" data-title="Property">55.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d595410e28 d595410e40" data-title="Property"><samp class="codeph apex_code">sql</samp></td>
              <td class="entry" headers="d595410e31" data-title="Type">String</td>
              <td class="entry" headers="d595410e34" data-title="Description">
                <span class="ph" id="sql"><a name="sql"><!-- --></a>Dbt SQL.</span>
                <p class="p" id="sqlDateFormat"><a name="sqlDateFormat"><!-- --></a>Dbt SQL date strings must be in ISO 8601
                  format , for example, 2011-02-25T18:24:31.000Z.</p>
                <p class="p">For details about supported
                  validations, see <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.264.0.apexcode.meta/apexcode/connectapi_features_cdp_cbt_validations.htm" target="_blank" title="HTML (New Window)">Supported Validations for
                    Segment Data Build Tool Model SQL</a>.</p>
              </td>
              <td class="entry" headers="d595410e37" data-title="Required or Optional">Required</td>
              <td class="entry" headers="d595410e28 d595410e40" data-title="Property">55.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.CdpSegmentDbtInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cdp_segment_dbt.htm "Segment dbt input.")