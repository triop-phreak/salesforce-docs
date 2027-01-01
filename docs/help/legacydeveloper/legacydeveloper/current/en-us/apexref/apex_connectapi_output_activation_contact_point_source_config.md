---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 4547fa19e7d7fdfdc9d4b282325c0c8bbeb31cc76aab5e0aee691eb62cdc0dcd
title: ConnectApi.ActivationContactPointSourceConfig
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_activation_contact_point_source_config.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_activation_contact_point_source_config.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: eea70ec88207a2ffd2cd085ac470151571546de42eb400197341dfc314d3c347
description: Represents an activation contact point source configuration output.
---
# ConnectApi.ActivationContactPointSourceConfig

Represents an activation contact point source configuration output.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d793129e26">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d793129e28">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d793129e30">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d793129e32">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d793129e26" data-title="Property Name"><samp class="codeph apex_code">dataSourceId</samp></td>
              <td class="entry" headers="d793129e28" data-title="Type">String</td>
              <td class="entry" headers="d793129e30" data-title="Description"><span class="ph" id="dataSourceId"><a name="dataSourceId"><!-- --></a>ID of the data source.</span></td>
              <td class="entry" headers="d793129e32" data-title="Available Version">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d793129e26" data-title="Property Name"><samp class="codeph apex_code">dataSourceName</samp></td>
              <td class="entry" headers="d793129e28" data-title="Type">String</td>
              <td class="entry" headers="d793129e30" data-title="Description"><span class="ph" id="dataSourceName"><a name="dataSourceName"><!-- --></a>Name of the data source.</span></td>
              <td class="entry" headers="d793129e32" data-title="Available Version">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d793129e26" data-title="Property Name"><samp class="codeph apex_code">dataSourcePreference</samp></td>

              <td class="entry" headers="d793129e28" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#ContactPointPrefEnum"><samp class="codeph apex_code">ContactPointPrefEnum</samp></a></td>

              <td class="entry" headers="d793129e30" data-title="Description">Type of contact point.<ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">ContactPointPrefAny</samp></li>
                  <li class="li"><samp class="codeph nolang">ContactPointPrefBusiness</samp></li>
                  <li class="li"><samp class="codeph nolang">ContactPointPrefPersonal</samp></li>
                  <li class="li"><samp class="codeph nolang">ContactPointPrefPrimary</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d793129e32" data-title="Available Version">60.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d793129e26" data-title="Property Name"><samp class="codeph apex_code">dataSourcePriority</samp></td>
              <td class="entry" headers="d793129e28" data-title="Type">Integer</td>
              <td class="entry" headers="d793129e30" data-title="Description"><span class="ph" id="dataSourcePriority"><a name="dataSourcePriority"><!-- --></a>Priority of the data source.</span></td>
              <td class="entry" headers="d793129e32" data-title="Available Version">60.0</td>
            </tr>
          </tbody>
        </table>