---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: bb073e89b64f8c6cf6a7a9dfb863c2255f93c9a4026416cbb5a3deddcb84ec69
title: ConnectApi.PaymentAuthAdjustmentResponse
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_auth_adjustment_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_auth_adjustment_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 312e1abcc756aa2d3e93a2497648e726ad7f8a559a5359e98f07d0a07a7df6fc
description: Authorization Adjustment output representation.
---
# ConnectApi.PaymentAuthAdjustmentResponse

Authorization Adjustment output representation.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d815009e28">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d815009e31">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d815009e34">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d815009e37">Available Version</th>

            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d815009e28" data-title="Property Name"><samp class="codeph apex_code">accountId</samp></td>
              <td class="entry" headers="d815009e31" data-title="Type">String</td>
              <td class="entry" headers="d815009e34" data-title="Description"><span class="ph" id="accountId"><a name="accountId"><!-- --></a>ID of the account containing the payment authorization being
                  adjusted.</span></td>
              <td class="entry" headers="d815009e37" data-title="Available Version">51.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d815009e28" data-title="Property Name"><samp class="codeph apex_code">amount</samp></td>
              <td class="entry" headers="d815009e31" data-title="Type">Double</td>
              <td class="entry" headers="d815009e34" data-title="Description"><span class="ph" id="amount"><a name="amount"><!-- --></a>Amount of the payment authorization adjustment.</span></td>
              <td class="entry" headers="d815009e37" data-title="Available Version">51.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d815009e28" data-title="Property Name"><samp class="codeph apex_code">currencyIsoCode</samp></td>
              <td class="entry" headers="d815009e31" data-title="Type">String</td>
              <td class="entry" headers="d815009e34" data-title="Description"><span class="ph" id="currencyIsoCode"><a name="currencyIsoCode"><!-- --></a>Three-letter ISO 4217 currency code associated with the payment
                  authorization adjustment.</span></td>
              <td class="entry" headers="d815009e37" data-title="Available Version">51.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d815009e28" data-title="Property Name"><samp class="codeph apex_code">effectiveDate</samp></td>
              <td class="entry" headers="d815009e31" data-title="Type">Datetime</td>
              <td class="entry" headers="d815009e34" data-title="Description"><span class="ph" id="effectiveDate"><a name="effectiveDate"><!-- --></a>Date when the authorization adjustment becomes effective.</span></td>
              <td class="entry" headers="d815009e37" data-title="Available Version">51.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d815009e28" data-title="Property Name"><samp class="codeph apex_code">id</samp></td>
              <td class="entry" headers="d815009e31" data-title="Type">String</td>
              <td class="entry" headers="d815009e34" data-title="Description"><span class="ph" id="id"><a name="id"><!-- --></a>ID of the PaymentAuthAdjustment record.</span></td>
              <td class="entry" headers="d815009e37" data-title="Available Version">51.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d815009e28" data-title="Property Name"><samp class="codeph apex_code">paymentAuthAdjustmentNumber</samp></td>
              <td class="entry" headers="d815009e31" data-title="Type">String</td>
              <td class="entry" headers="d815009e34" data-title="Description"><span class="ph" id="paymentAuthAdjustmentNumber"><a name="paymentAuthAdjustmentNumber"><!-- --></a>System-defined reference number.</span></td>
              <td class="entry" headers="d815009e37" data-title="Available Version">51.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d815009e28" data-title="Property Name"><samp class="codeph apex_code">requestDate</samp></td>
              <td class="entry" headers="d815009e31" data-title="Type">Datetime</td>
              <td class="entry" headers="d815009e34" data-title="Description"><span class="ph" id="requestDate"><a name="requestDate"><!-- --></a>Date when the authorization adjustment transaction
                  occurred.</span></td>
              <td class="entry" headers="d815009e37" data-title="Available Version">51.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d815009e28" data-title="Property Name"><samp class="codeph apex_code">status</samp></td>
              <td class="entry" headers="d815009e31" data-title="Type">String</td>
              <td class="entry" headers="d815009e34" data-title="Description">Status of the payment authorization adjustment.Possible values are:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph nolang">Canceled</samp>: The payment authorization
                    reversal has been canceled. The parent authorization has returned to its
                    pre-reversal balance.
                  </li>

                  <li class="li">
                    <samp class="codeph nolang">Draft</samp>: The payment authorization reversal
                    can be edited before applying it against the parent authorization.
                  </li>

                  <li class="li">
                    <samp class="codeph nolang">Processed</samp>: The payment authorization
                    reversal has been finalized.
                  </li>

                </ul>
                Users can change the status as follows:<ul class="ul bulletList">
                  <li class="li">Draft to Processed</li>

                  <li class="li">Processed to Canceled</li>

                  <li class="li">Draft to Canceled</li>

                </ul>
              </td>
              <td class="entry" headers="d815009e37" data-title="Available Version">51.0</td>
            </tr>
          </tbody>
        </table>