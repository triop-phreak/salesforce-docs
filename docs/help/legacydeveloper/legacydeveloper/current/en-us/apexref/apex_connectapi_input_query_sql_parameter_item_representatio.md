---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 7e5282f2ac521010f0dbe853af8fea5534ddbc8228c3289e6f6d54c5bded3b8d
title: ConnectApi.QuerySqlParameterItem
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_query_sql_parameter_item_representatio.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_query_sql_parameter_item_representatio.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d8b3da8041a8dca2bcf2b7492a97daab18e37fb0bdb788fa41c99b1e48aa1fe
description: Represents the parameter fields for an SQL query input.
---
# ConnectApi.QuerySqlParameterItem

Represents the parameter fields for an SQL query input.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d711728e46">Property</th>

              <th class="featureTableHeader vertical-align-top " id="d711728e49">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d711728e52">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d711728e55">Required or Optional</th>

              <th class="featureTableHeader vertical-align-top " id="d711728e58">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d711728e46 d711728e58" data-title="Property"><samp class="codeph apex_code">name</samp></td>

              <td class="entry" headers="d711728e49" data-title="Type">String</td>

              <td class="entry" headers="d711728e52" data-title="Description"><span class="ph" id="name"><a name="name"><!-- --></a>Name of the SQL parameter.</span></td>

              <td class="entry" headers="d711728e55" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d711728e46 d711728e58" data-title="Property">62.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d711728e46 d711728e58" data-title="Property"><samp class="codeph apex_code">type</samp></td>

              <td class="entry" headers="d711728e49" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#TypeEnum"><samp class="codeph apex_code">TypeEnum</samp></a></td>

              <td class="entry" headers="d711728e52" data-title="Description">Type of the SQL parameter.<ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">ArrayOfX</samp></li>
                  <li class="li"><samp class="codeph nolang">BigInt</samp></li>
                  <li class="li"><samp class="codeph nolang">Bool</samp></li>
                  <li class="li"><samp class="codeph nolang">Char</samp></li>
                  <li class="li"><samp class="codeph nolang">Date</samp></li>
                  <li class="li"><samp class="codeph nolang">Double</samp></li>
                  <li class="li"><samp class="codeph nolang">Foat</samp></li>
                  <li class="li"><samp class="codeph nolang">Integer</samp></li>
                  <li class="li"><samp class="codeph nolang">Numeric</samp></li>
                  <li class="li"><samp class="codeph nolang">Oid</samp></li>
                  <li class="li"><samp class="codeph nolang">SmallInt</samp></li>
                  <li class="li"><samp class="codeph nolang">Time</samp></li>
                  <li class="li"><samp class="codeph nolang">Timestamp</samp></li>
                  <li class="li"><samp class="codeph nolang">TimestampTZ</samp></li>
                  <li class="li"><samp class="codeph nolang">Unspecified</samp></li>
                  <li class="li"><samp class="codeph nolang">Varchar</samp></li>
                </ul>
              </td>

              <td class="entry" headers="d711728e55" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d711728e46 d711728e58" data-title="Property">62.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d711728e46 d711728e58" data-title="Property"><samp class="codeph apex_code">value</samp></td>

              <td class="entry" headers="d711728e49" data-title="Type">String</td>

              <td class="entry" headers="d711728e52" data-title="Description"><span class="ph" id="value"><a name="value"><!-- --></a>Value of the SQL parameter.</span></td>

              <td class="entry" headers="d711728e55" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d711728e46 d711728e58" data-title="Property">62.0</td>

            </tr>

          </tbody>

        </table>