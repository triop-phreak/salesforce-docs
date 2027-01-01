---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 6082958cccf72c3cab6dc908da74eafdc2f5b0b895ed8a6a0fe097747fa941fc
title: ConnectApi.CdpQueryMetadataEntityOutput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_cdp_query_metadata_entity_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_query_metadata_entity_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 167e2572a267dc9a5dbfbab519563c0ef3ff04ebd55ddc972e1a8a3333fbd87a
description: Represents a metadata entity.
---
# ConnectApi.CdpQueryMetadataEntityOutput

Represents a metadata entity.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d872238e47">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d872238e50">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d872238e53">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d872238e56">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d872238e47" data-title="Property Name"><samp class="codeph apex_code">category</samp></td>

              <td class="entry" headers="d872238e50" data-title="Type">String</td>

              <td class="entry" headers="d872238e53" data-title="Description">
                <span class="ph" id="category"><a name="category"><!-- --></a>Category of the metadata entity. Supported values are:</span>
                <ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">Activation_Audience</samp></li>

                  <li class="li"><samp class="codeph apex_code">CG_Audience</samp></li>

                  <li class="li"><samp class="codeph apex_code">Content</samp></li>

                  <li class="li"><samp class="codeph apex_code">Directory_Table</samp></li>

                  <li class="li"><samp class="codeph apex_code">Engagement</samp></li>

                  <li class="li"><samp class="codeph apex_code">Profile</samp></li>

                  <li class="li"><samp class="codeph apex_code">Related</samp></li>

                  <li class="li"><samp class="codeph apex_code">Segment_Membership</samp></li>

                  <li class="li"><samp class="codeph apex_code">Vector_Embedding</samp></li>

                </ul>
              </td>

              <td class="entry" headers="d872238e56" data-title="Available Version">66.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d872238e47" data-title="Property Name"><samp class="codeph apex_code">displayName</samp></td>

              <td class="entry" headers="d872238e50" data-title="Type">String</td>

              <td class="entry" headers="d872238e53" data-title="Description"><span class="ph" id="displayName"><a name="displayName"><!-- --></a>Display name of the entity.</span></td>

              <td class="entry" headers="d872238e56" data-title="Available Version">66.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d872238e47" data-title="Property Name"><samp class="codeph apex_code">name</samp></td>

              <td class="entry" headers="d872238e50" data-title="Type">String</td>

              <td class="entry" headers="d872238e53" data-title="Description"><span class="ph" id="name"><a name="name"><!-- --></a>Name of the entity.</span></td>

              <td class="entry" headers="d872238e56" data-title="Available Version">66.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d872238e47" data-title="Property Name"><samp class="codeph apex_code">type</samp></td>

              <td class="entry" headers="d872238e50" data-title="Type">String</td>

              <td class="entry" headers="d872238e53" data-title="Description">
                <span class="ph" id="type"><a name="type"><!-- --></a>Type of metadata entity. Supported values are:</span>
                <ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">Calculated_Insight</samp></li>

                  <li class="li"><samp class="codeph apex_code">DataLakeObject</samp></li>

                  <li class="li"><samp class="codeph apex_code">DataModelObject</samp></li>

                </ul>
              </td>

              <td class="entry" headers="d872238e56" data-title="Available Version">66.0</td>

            </tr>

          </tbody>

        </table>