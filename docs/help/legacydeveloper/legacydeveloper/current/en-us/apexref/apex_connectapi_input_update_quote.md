---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 1511f12cd4cada38ea1331b37ed85ff67b82b24a2bb3699c92c12e69c8d3b578
title: ConnectApi.updateQuoteInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_update_quote.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_update_quote.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1eda3e8ed822a551652e29537d2bcc590f29ecdece8731de8777ccd803c861ad
description: Input representation for updating the quote status and optionally creating an associated note.
---
# ConnectApi.updateQuoteInput

Input representation for updating the quote status and optionally creating an associated note.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d745084e26">Property</th>
              <th class="featureTableHeader vertical-align-top " id="d745084e28">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d745084e30">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d745084e32">Required or Optional</th>
              <th class="featureTableHeader vertical-align-top " id="d745084e34">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d745084e26 d745084e34" data-title="Property"><samp class="codeph apex_code">note</samp></td>
              <td class="entry" headers="d745084e28" data-title="Type"><samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_commerce_note.htm" title="Input representation for a note associated with a quote.">ConnectApi.CommerceNoteInputRepresentation</a></samp></td>
              <td class="entry" headers="d745084e30" data-title="Description"><span class="ph" id="note"><a name="note"><!-- --></a>Note to be added to the quote.</span></td>
              <td class="entry" headers="d745084e32" data-title="Required or Optional">Optional</td>
              <td class="entry" headers="d745084e26 d745084e34" data-title="Property">67.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d745084e26 d745084e34" data-title="Property"><samp class="codeph apex_code">status</samp></td>
              <td class="entry" headers="d745084e28" data-title="Type">String</td>
              <td class="entry" headers="d745084e30" data-title="Description">
                <span class="ph" id="status"><a name="status"><!-- --></a>New status to apply to the quote. If not specified, the existing status
                  remains unchanged.</span>
                <p class="p">Valid values:</p>
                <ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">Draft</samp>—Renogiate the quote.
                  </li>

                  <li class="li">
                    <samp class="codeph apex_code">Denied</samp>—Decline the quote.
                  </li>

                </ul>
              </td>
              <td class="entry" headers="d745084e32" data-title="Required or Optional">Required</td>
              <td class="entry" headers="d745084e26 d745084e34" data-title="Property">67.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [updateQuote(webstoreId, quoteId, updateQuoteInput)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CommerceQuotes_static_methods.htm#apex_ConnectAPI_CommerceQuotes_updateQuote_2 "Initiate a quote renegotiation or decline a quote.")
- [ConnectApi.UpdateQuoteOutput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_update_quote_output.htm "Representation of the quote update response.")