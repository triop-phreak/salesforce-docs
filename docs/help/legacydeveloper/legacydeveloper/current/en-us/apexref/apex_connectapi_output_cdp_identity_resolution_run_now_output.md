---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 52a3bc821c428aa706924dfbc5e0dcd95c4fa9abdc1400354172ec5446ac1b02
title: ConnectApi.CdpIdentityResolutionRunNowOutput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_cdp_identity_resolution_run_now_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_identity_resolution_run_now_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec236c3b042551b6c03eb74f3ddcca33e62f868163a61fc72e9c6d42f8b193ab
description: Identity resolution ruleset run now output.
---
# ConnectApi.CdpIdentityResolutionRunNowOutput

Identity resolution ruleset run now output.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d866835e26">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d866835e28">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d866835e30">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d866835e32">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d866835e26" data-title="Property Name"><samp class="codeph apex_code">resultCode</samp></td>
              <td class="entry" headers="d866835e28" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#CdpIdentityResolutionRunNowResultCode"><samp class="codeph apex_code">ConnectApi.​CdpIdentityResolution​RunNowResultCode</samp></a></td>
              <td class="entry" headers="d866835e30" data-title="Description">Result of an identity resolution ruleset job run. Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">ExceededMaximumNumberOf​SuccessfulRunsAllowedIn24Hours</samp></li>
                  <li class="li"><samp class="codeph apex_code">IdentityResolutionJobIsAlready​Running</samp></li>
                  <li class="li"><samp class="codeph apex_code">NoPendingChangesJobRunSkipped</samp></li>
                  <li class="li"><samp class="codeph apex_code">SuccessfullySubmittedIdentity​ResolutionJobRunRequest</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d866835e32" data-title="Available Version">57.0</td>
            </tr>
          </tbody>
        </table>