---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: fee7b1954780062203729f33ea97f1e5e93de8870a07e1b55a60474104505d5c
title: ConnectApi.ContactPointSourceInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_contact_point_source.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_contact_point_source.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ed31ca4f1d854f89442b9b7cd99d48c8ddf4bb249d44ee76542a999a04d1953
description: Represents the configuration input for contact point sources.
---
# ConnectApi.ContactPointSourceInput

Represents the configuration input for contact point sources.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d610433e26">Property</th>
              <th class="featureTableHeader vertical-align-top " id="d610433e28">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d610433e30">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d610433e32">Required or Optional</th>
              <th class="featureTableHeader vertical-align-top " id="d610433e34">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d610433e26 d610433e34" data-title="Property"><samp class="codeph apex_code">dataSourceId</samp></td>
              <td class="entry" headers="d610433e28" data-title="Type">String</td>
              <td class="entry" headers="d610433e30" data-title="Description"><span class="ph" id="dataSourceId"><a name="dataSourceId"><!-- --></a>Record ID of the data source.</span></td>
              <td class="entry" headers="d610433e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d610433e26 d610433e34" data-title="Property">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d610433e26 d610433e34" data-title="Property"><samp class="codeph apex_code">dataSourcePreference</samp></td>

              <td class="entry" headers="d610433e28" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#ContactPointPrefEnum"><samp class="codeph apex_code">ContactPointPrefEnum</samp></a></td>

              <td class="entry" headers="d610433e30" data-title="Description">Type of contact point.<ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">ContactPointPrefAny</samp></li>
                  <li class="li"><samp class="codeph nolang">ContactPointPrefBusiness</samp></li>
                  <li class="li"><samp class="codeph nolang">ContactPointPrefPersonal</samp></li>
                  <li class="li"><samp class="codeph nolang">ContactPointPrefPrimary</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d610433e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d610433e26 d610433e34" data-title="Property">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d610433e26 d610433e34" data-title="Property"><samp class="codeph apex_code">dataSourcePriority</samp></td>
              <td class="entry" headers="d610433e28" data-title="Type">Integer</td>
              <td class="entry" headers="d610433e30" data-title="Description"><span class="ph" id="dataSourcePriority"><a name="dataSourcePriority"><!-- --></a>Priority of the data source.</span></td>
              <td class="entry" headers="d610433e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d610433e26 d610433e34" data-title="Property">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d610433e26 d610433e34" data-title="Property"><samp class="codeph apex_code">id</samp></td>
              <td class="entry" headers="d610433e28" data-title="Type">String</td>
              <td class="entry" headers="d610433e30" data-title="Description"><span class="ph" id="id"><a name="id"><!-- --></a>ID of the data source.</span></td>
              <td class="entry" headers="d610433e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d610433e26 d610433e34" data-title="Property">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d610433e26 d610433e34" data-title="Property"><samp class="codeph apex_code">name</samp></td>
              <td class="entry" headers="d610433e28" data-title="Type">String</td>
              <td class="entry" headers="d610433e30" data-title="Description"><span class="ph" id="name"><a name="name"><!-- --></a>Name of the data source.</span></td>
              <td class="entry" headers="d610433e32" data-title="Required or Optional"></td>
              <td class="entry" headers="d610433e26 d610433e34" data-title="Property">60.0</td>
            </tr>
          </tbody>
        </table>