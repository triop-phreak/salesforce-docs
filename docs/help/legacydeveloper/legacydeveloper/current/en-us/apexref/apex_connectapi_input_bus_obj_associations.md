---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 41988cc85b7e90426ceb7c841acfbff3e94cbee61ae439164dba006fc7a2959c
title: ConnectApi.BusObjAssociationsInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_bus_obj_associations.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_bus_obj_associations.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 851fd7798a5187904e67160c25c81d9f7c6d8c11ceaab8477cf6c016f0dcfb3a
description: Business objective association.
---
# ConnectApi.BusObjAssociationsInputRepresentation

Business objective association.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d567472e26">Property</th>
              <th class="featureTableHeader vertical-align-top " id="d567472e28">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d567472e30">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d567472e32">Required or Optional</th>
              <th class="featureTableHeader vertical-align-top " id="d567472e34">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d567472e26 d567472e34" data-title="Property"><samp class="codeph apex_code">id</samp></td>
              <td class="entry" headers="d567472e28" data-title="Type">String</td>
              <td class="entry" headers="d567472e30" data-title="Description"><span class="ph" id="id"><a name="id"><!-- --></a>Association ID for the business objective, or goal.</span></td>
              <td class="entry" headers="d567472e32" data-title="Required or Optional">Required</td>
              <td class="entry" headers="d567472e26 d567472e34" data-title="Property">59.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d567472e26 d567472e34" data-title="Property"><samp class="codeph apex_code">type</samp></td>
              <td class="entry" headers="d567472e28" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#GoalDefinitionCategoryEnum"><samp class="codeph apex_code">ConnectApi.​GoalDefinition​CategoryEnum</samp></a></td>
              <td class="entry" headers="d567472e30" data-title="Description">Definition category of the business objective, or goal. Values
                are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">Webstore</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d567472e32" data-title="Required or Optional">Required</td>
              <td class="entry" headers="d567472e26 d567472e34" data-title="Property">59.0</td>
            </tr>
          </tbody>
        </table>