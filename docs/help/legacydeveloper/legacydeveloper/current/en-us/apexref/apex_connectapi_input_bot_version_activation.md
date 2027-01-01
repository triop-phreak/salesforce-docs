---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 14691ccdf9b8ba3ed331c3b6be14af79d75cafe1c7d5d87be8e0c9c873f745a6
title: ConnectApi.BotVersionActivationInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_bot_version_activation.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_bot_version_activation.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c633c6429ae8926aa360d683739d545cb5cb4131a25fb8ecdd7ea3bf0e9887d
description: Activation status of the bot version.
---
# ConnectApi.BotVersionActivationInput

Activation status of the bot version.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d566732e27">Property</th>
              <th class="featureTableHeader vertical-align-top " id="d566732e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d566732e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d566732e33">Required or Optional</th>
              <th class="featureTableHeader vertical-align-top " id="d566732e35">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d566732e27 d566732e35" data-title="Property"><samp class="codeph apex_code">status</samp></td>

              <td class="entry" headers="d566732e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#BotVersionActivationStatus"><samp class="codeph apex_code">ConnectApi.​BotVersion​ActivationStatus</samp></a></td>

              <td class="entry" headers="d566732e31" data-title="Description">Activation status of the bot version.
                Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">Active</samp></li>
                  <li class="li"><samp class="codeph nolang">Inactive</samp></li>
                </ul>
                Activation status must be specified in the <var class="keyword varname">status</var> or <var class="keyword varname">postBody</var> parameter.</td>

              <td class="entry" headers="d566732e33" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d566732e27 d566732e35" data-title="Property">50.0</td>

            </tr>
          </tbody>
        </table>