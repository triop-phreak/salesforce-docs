---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 372c91826995ed644bffd13773722f346849c3adf9174a41f8692b48ffea147a
title: ConnectApi.ActivationData
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_activation_data.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_activation_data.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 752d993421f1fb25801919c9f6d0d6b99203322e2beb7c552d8554cc905e9b29
description: Represents the activation data for an Audience Data Model Object (DMO).
---
# ConnectApi.ActivationData

Represents the activation data for an Audience Data Model Object (DMO).

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d794044e46">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d794044e49">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d794044e52">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d794044e55">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d794044e46" data-title="Property Name"><samp class="codeph apex_code">activatedEntityFqk</samp></td>

              <td class="entry" headers="d794044e49" data-title="Type">String</td>

              <td class="entry" headers="d794044e52" data-title="Description"><span class="ph" id="activatedEntityFqk"><a name="activatedEntityFqk"><!-- --></a>Fully Qualified Key (FQK) of the activated
                  entity.</span></td>

              <td class="entry" headers="d794044e55" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d794044e46" data-title="Property Name"><samp class="codeph apex_code">activatedOnId</samp></td>

              <td class="entry" headers="d794044e49" data-title="Type">String</td>

              <td class="entry" headers="d794044e52" data-title="Description"><span class="ph" id="activatedOnId"><a name="activatedOnId"><!-- --></a>ActivateOn entity ID, such as the Individual.Id or the
                  Unified Individual.Id.</span></td>

              <td class="entry" headers="d794044e55" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d794044e46" data-title="Property Name"><samp class="codeph apex_code">activationRecord</samp></td>

              <td class="entry" headers="d794044e49" data-title="Type">String</td>

              <td class="entry" headers="d794044e52" data-title="Description"><span class="ph" id="activationRecord"><a name="activationRecord"><!-- --></a>Activated attributes payload as JSON
                  BLOB.</span></td>

              <td class="entry" headers="d794044e55" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d794044e46" data-title="Property Name"><samp class="codeph apex_code">deltaType</samp></td>

              <td class="entry" headers="d794044e49" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#AudienceDMODeltaTypeEnum"><samp class="codeph apex_code">AudienceDMODeltaTypeEnum</samp></a>
              </td>

              <td class="entry" headers="d794044e52" data-title="Description">Delta type of the activation.<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph nolang">A</samp>—ADDED
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">D</samp>—DELETED
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">E</samp>—EXISTING
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">U</samp>—UPDATED
                  </li>
                </ul>
              </td>

              <td class="entry" headers="d794044e55" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d794044e46" data-title="Property Name"><samp class="codeph apex_code">publishDate</samp></td>

              <td class="entry" headers="d794044e49" data-title="Type">String</td>

              <td class="entry" headers="d794044e52" data-title="Description"><span class="ph" id="publishDate"><a name="publishDate"><!-- --></a>Date that the activation was published.</span></td>

              <td class="entry" headers="d794044e55" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d794044e46" data-title="Property Name"><samp class="codeph apex_code">segmentId</samp></td>

              <td class="entry" headers="d794044e49" data-title="Type">String</td>

              <td class="entry" headers="d794044e52" data-title="Description"><span class="ph" id="segmentId"><a name="segmentId"><!-- --></a>Unique ID for each segment.</span></td>

              <td class="entry" headers="d794044e55" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d794044e46" data-title="Property Name"><samp class="codeph apex_code">segmentOnId</samp></td>

              <td class="entry" headers="d794044e49" data-title="Type">String</td>

              <td class="entry" headers="d794044e52" data-title="Description"><span class="ph" id="segmentOnId"><a name="segmentOnId"><!-- --></a>Key identifier based on the SegmentOn enity. Same as
                  Activated-entity-id when ActivateOn = SegmentOn.</span></td>

              <td class="entry" headers="d794044e55" data-title="Available Version">60.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d794044e46" data-title="Property Name"><samp class="codeph apex_code">segmentedEntityFqk</samp></td>

              <td class="entry" headers="d794044e49" data-title="Type">String</td>

              <td class="entry" headers="d794044e52" data-title="Description"><span class="ph" id="segmentedEntityFqk"><a name="segmentedEntityFqk"><!-- --></a>Fully Qualified Key (FQK) of the segmented
                  entity.</span></td>

              <td class="entry" headers="d794044e55" data-title="Available Version">60.0</td>

            </tr>

          </tbody>

        </table>