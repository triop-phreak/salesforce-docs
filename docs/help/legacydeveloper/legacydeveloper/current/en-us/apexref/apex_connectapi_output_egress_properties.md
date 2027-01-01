---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 26a9843fdce31443e8ebf035819ceb0b9f1945f9d6fef52de8485e9f6007ee3e
title: ConnectApi.EgressPropertiesRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_egress_properties.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_egress_properties.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: fdc43c88d5e800e7b6d4e380f39e5359e84a9c85a58b3bed92a9848415cd2daf
description: Represents the details for egress properties of the activation target.
---
# ConnectApi.EgressPropertiesRepresentation

Represents the details for egress properties of the activation target.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d951329e46">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d951329e49">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d951329e52">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d951329e55">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d951329e46" data-title="Property Name"><samp class="codeph apex_code">childFolder</samp></td>

              <td class="entry" headers="d951329e49" data-title="Type">String</td>

              <td class="entry" headers="d951329e52" data-title="Description"><span class="ph" id="childFolder"><a name="childFolder"><!-- --></a>Path of the child folder.</span></td>

              <td class="entry" headers="d951329e55" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d951329e46" data-title="Property Name"><samp class="codeph apex_code">customFilename</samp></td>

              <td class="entry" headers="d951329e49" data-title="Type">String</td>

              <td class="entry" headers="d951329e52" data-title="Description"><span class="ph" id="customFilename"><a name="customFilename"><!-- --></a>Custom name of the output file. Either
                  <samp class="codeph apex_code">customFilename</samp> or
                  <samp class="codeph apex_code">predeterminedFilename</samp> must be present.</span></td>

              <td class="entry" headers="d951329e55" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d951329e46" data-title="Property Name"><samp class="codeph apex_code">fileNameType</samp></td>

              <td class="entry" headers="d951329e49" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#EgressFileNameTypeEnum"><samp class="codeph apex_code">
                    EgressFileNameTypeEnum</samp></a>
              </td>

              <td class="entry" headers="d951329e52" data-title="Description">
                Type of egress file name.
                <ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">Custom</samp></li>
                  <li class="li"><samp class="codeph apex_code">Predetermined</samp></li>
                </ul>

              </td>

              <td class="entry" headers="d951329e55" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d951329e46" data-title="Property Name"><samp class="codeph apex_code">filenameDateSuffixFormat</samp></td>

              <td class="entry" headers="d951329e49" data-title="Type">String</td>

              <td class="entry" headers="d951329e52" data-title="Description"><span class="ph" id="filenameDateSuffixFormat"><a name="filenameDateSuffixFormat"><!-- --></a>Date suffix format for the output file
                  name.</span></td>

              <td class="entry" headers="d951329e55" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d951329e46" data-title="Property Name"><samp class="codeph apex_code">isSubfolderCreationEnabled</samp></td>

              <td class="entry" headers="d951329e49" data-title="Type">Boolean</td>

              <td class="entry" headers="d951329e52" data-title="Description"><span class="ph" id="isSubfolderCreationEnabled"><a name="isSubfolderCreationEnabled"><!-- --></a>Indicates whether subfolder creation is enabled
                  (<samp class="codeph apex_code"><span class="keyword">true</span></samp>) or not (<samp class="codeph apex_code"><span class="keyword">false</span></samp>).</span></td>

              <td class="entry" headers="d951329e55" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d951329e46" data-title="Property Name"><samp class="codeph apex_code">outputCompressionFormat</samp></td>

              <td class="entry" headers="d951329e49" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#CompressionFormatEnum"><samp class="codeph apex_code">
                    CompressionFormatEnum</samp></a>
              </td>

              <td class="entry" headers="d951329e52" data-title="Description">
                Compression format for the output file.
                <ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">Bzip2</samp></li>
                  <li class="li"><samp class="codeph apex_code">Gzip</samp></li>
                  <li class="li">
                    <samp class="codeph apex_code">None</samp>-No compression
                  </li>
                </ul>

              </td>

              <td class="entry" headers="d951329e55" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d951329e46" data-title="Property Name"><samp class="codeph apex_code">outputDelimiter</samp></td>

              <td class="entry" headers="d951329e49" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#FileDelimiterEnum"><samp class="codeph apex_code">
                    FileDelimiterEnum</samp></a>
              </td>

              <td class="entry" headers="d951329e52" data-title="Description">
                Field delimiter for the output file.
                <ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">BrokenPipe</samp></li>
                  <li class="li"><samp class="codeph apex_code">Caret</samp></li>
                  <li class="li"><samp class="codeph apex_code">Colon</samp></li>
                  <li class="li"><samp class="codeph apex_code">Comma</samp></li>
                  <li class="li"><samp class="codeph apex_code">Hash</samp></li>
                  <li class="li"><samp class="codeph apex_code">Pipe</samp></li>
                  <li class="li"><samp class="codeph apex_code">Semicolon</samp></li>
                  <li class="li"><samp class="codeph apex_code">Slash</samp></li>
                  <li class="li"><samp class="codeph apex_code">Tab</samp></li>
                  <li class="li"><samp class="codeph apex_code">Tilde</samp></li>
                  <li class="li"><samp class="codeph apex_code">Underscore</samp></li>
                </ul>

              </td>

              <td class="entry" headers="d951329e55" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d951329e46" data-title="Property Name"><samp class="codeph apex_code">outputFormat</samp></td>

              <td class="entry" headers="d951329e49" data-title="Type">String</td>

              <td class="entry" headers="d951329e52" data-title="Description"><span class="ph" id="outputFormat"><a name="outputFormat"><!-- --></a>Output format of the activation target.</span></td>

              <td class="entry" headers="d951329e55" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d951329e46" data-title="Property Name"><samp class="codeph apex_code">outputMaxFileSizeMegaBytes</samp></td>

              <td class="entry" headers="d951329e49" data-title="Type">Long</td>

              <td class="entry" headers="d951329e52" data-title="Description"><span class="ph" id="outputMaxFileSizeMegaBytes"><a name="outputMaxFileSizeMegaBytes"><!-- --></a>Maximum size of the output file in megabytes.</span></td>

              <td class="entry" headers="d951329e55" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d951329e46" data-title="Property Name"><samp class="codeph apex_code">outputMaxRecordsPerFile</samp></td>

              <td class="entry" headers="d951329e49" data-title="Type">Long</td>

              <td class="entry" headers="d951329e52" data-title="Description"><span class="ph" id="outputMaxRecordsPerFile"><a name="outputMaxRecordsPerFile"><!-- --></a>Maximum number of records in the output file.</span></td>

              <td class="entry" headers="d951329e55" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d951329e46" data-title="Property Name"><samp class="codeph apex_code">predeterminedFilename</samp></td>

              <td class="entry" headers="d951329e49" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#PreDeterminedFileNameEnum"><samp class="codeph apex_code">
                    PreDeterminedFileNameEnum</samp></a>
              </td>

              <td class="entry" headers="d951329e52" data-title="Description">
                Predetermined name of the output file. Either <samp class="codeph nolang">customFilename</samp> or <samp class="codeph nolang">predeterminedFilename</samp> must be present.
                <ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">Activation</samp></li>
                  <li class="li"><samp class="codeph nolang">Segment</samp></li>
                  <li class="li"><samp class="codeph nolang">SegmentActivation</samp></li>
                </ul>

              </td>

              <td class="entry" headers="d951329e55" data-title="Available Version">60.0</td>

            </tr>

          </tbody>

        </table>