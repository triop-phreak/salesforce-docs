---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 52cc4d528a6c554aeb87feb852cd9c1024c34317b16b5788df142ef29df3c287
title: ConnectApi.DigestJob
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_digest_job.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_digest_job.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff612bf9e4cb73f3fa2c1d88c345b863f26b2f327044fa362cf5db0b60974f0e
description: Represents a successfully enqueued API digest job request.
---
# ConnectApi.DigestJob

Represents a successfully enqueued API digest job request.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d944596e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d944596e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d944596e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d944596e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d944596e27" data-title="Property Name"><samp class="codeph apex_code">period</samp></td>
              <td class="entry" headers="d944596e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#DigestFrequencyEnum"><samp class="codeph apex_code">ConnectApi.​DigestPeriod</samp></a></td>
              <td class="entry" headers="d944596e31" data-title="Description">Time period that’s included in a Chatter email digest. Values
                are:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">DailyDigest</samp>—The email includes up to the 50 latest posts from the previous day.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">WeeklyDigest</samp>—The email includes up to the 50 latest posts from the previous week.
                  </li>
                </ul>
              </td>
              <td class="entry" headers="d944596e33" data-title="Available Version">37.0</td>
            </tr>
          </tbody>
        </table>