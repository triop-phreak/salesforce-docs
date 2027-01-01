---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: b378eaaad6c80267b357e73b9a87887e5b5588e5e727b6afbc2a20d2fc4840fa
title: ConnectApi.FormFieldInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_form_field.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_form_field.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22083d88be3705050ca6561e1390cdda2991351902766b84d86cd3928b8c466b
description: Marketing integration form field.
---
# ConnectApi.FormFieldInput

Marketing integration form field.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d650979e27">Property</th>
              <th class="featureTableHeader vertical-align-top " id="d650979e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d650979e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d650979e33">Required or Optional</th>
              <th class="featureTableHeader vertical-align-top " id="d650979e35">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d650979e27 d650979e35" data-title="Property"><samp class="codeph apex_code">name</samp></td>
              <td class="entry" headers="d650979e29" data-title="Type">String</td>
              <td class="entry" headers="d650979e31" data-title="Description"><span class="ph" id="fieldName"><a name="fieldName"><!-- --></a>Name of the marketing integration form field.</span></td>
              <td class="entry" headers="d650979e33" data-title="Required or Optional">Required</td>
              <td class="entry" headers="d650979e27 d650979e35" data-title="Property">53.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d650979e27 d650979e35" data-title="Property"><samp class="codeph apex_code">type</samp></td>
              <td class="entry" headers="d650979e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#MarketingIntegrationFormFieldTypeEnum"><samp class="codeph apex_code">ConnectApi.​FormFieldType</samp></a></td>
              <td class="entry" headers="d650979e31" data-title="Description">Type of marketing integration form field. Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code"><span class="keyword">Boolean</span></samp></li>
                  <li class="li"><samp class="codeph apex_code"><span class="keyword">Date</span></samp></li>
                  <li class="li"><samp class="codeph apex_code">EmailAddress</samp></li>
                  <li class="li"><samp class="codeph apex_code">Number</samp></li>
                  <li class="li"><samp class="codeph apex_code">Text</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d650979e33" data-title="Required or Optional">Required</td>
              <td class="entry" headers="d650979e27 d650979e35" data-title="Property">53.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.FormInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_form.htm "Marketing integration form.")