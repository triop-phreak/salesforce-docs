---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: e5981108382417464f798f3c360d41e311721ac43cd31b6bd323d004ec48feea
title: ConnectApi.CardPaymentMethodOutput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_card_payment_method.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_card_payment_method.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 663c3b719aa8da8e335882ee76c50c29b932f747a49c5a0276cd596eb39307ad
description: Card payment method details output.
---
# ConnectApi.CardPaymentMethodOutput

Card payment method details output.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d833784e47">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d833784e50">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d833784e53">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d833784e56">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d833784e47" data-title="Property Name"><samp class="codeph apex_code">accountId</samp></td>

              <td class="entry" headers="d833784e50" data-title="Type">String</td>

              <td class="entry" headers="d833784e53" data-title="Description">Salesforce Payments account to which this payment method is linked.</td>

              <td class="entry" headers="d833784e56" data-title="Available Version">56.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d833784e47" data-title="Property Name"><samp class="codeph apex_code">autoPay</samp></td>

              <td class="entry" headers="d833784e50" data-title="Type">Boolean</td>

              <td class="entry" headers="d833784e53" data-title="Description">Indicates whether a token for recurring payments is being requested (<samp class="codeph nolang">true</samp>) or not (<samp class="codeph nolang">false</samp>). The token lets the payment method be used for recurring payments.</td>

              <td class="entry" headers="d833784e56" data-title="Available Version">56.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d833784e47" data-title="Property Name"><samp class="codeph apex_code">cardBin</samp></td>

              <td class="entry" headers="d833784e50" data-title="Type">String</td>

              <td class="entry" headers="d833784e53" data-title="Description"><span class="ph" id="cardBinDesc"><a name="cardBinDesc"><!-- --></a>Bank Identification Number (BIN).
                  The BIN is the first 4-6 numbers on a payment card
                  that identifies the card issuer.</span></td>

              <td class="entry" headers="d833784e56" data-title="Available Version">56.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d833784e47" data-title="Property Name"><samp class="codeph apex_code">cardCategory</samp></td>

              <td class="entry" headers="d833784e50" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#cardCategoryEnum">ConnectApi.​CardCategory</a></td>

              <td class="entry" headers="d833784e53" data-title="Description">
                <ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">CreditCard</samp></li>
                  <li class="li"><samp class="codeph apex_code">DebitCard</samp></li>
                </ul>

              </td>

              <td class="entry" headers="d833784e56" data-title="Available Version">56.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d833784e47" data-title="Property Name"><samp class="codeph apex_code">cardHolderFirstName</samp></td>

              <td class="entry" headers="d833784e50" data-title="Type">String</td>

              <td class="entry" headers="d833784e53" data-title="Description"><span class="ph" id="cardHolderFirstName"><a name="cardHolderFirstName"><!-- --></a>First name of the card holder</span></td>

              <td class="entry" headers="d833784e56" data-title="Available Version">56.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d833784e47" data-title="Property Name"><samp class="codeph apex_code">cardHolderLastName</samp></td>

              <td class="entry" headers="d833784e50" data-title="Type">String</td>

              <td class="entry" headers="d833784e53" data-title="Description"><span class="ph" id="cardHolderLastName"><a name="cardHolderLastName"><!-- --></a>Last name of the card holder</span></td>

              <td class="entry" headers="d833784e56" data-title="Available Version">56.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d833784e47" data-title="Property Name"><samp class="codeph apex_code">cardHolderName</samp></td>

              <td class="entry" headers="d833784e50" data-title="Type">String</td>

              <td class="entry" headers="d833784e53" data-title="Description"><span class="ph" id="cardHolderName"><a name="cardHolderName"><!-- --></a>Full name of card holder</span></td>

              <td class="entry" headers="d833784e56" data-title="Available Version">56.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d833784e47" data-title="Property Name"><samp class="codeph apex_code">cardLastFour</samp></td>

              <td class="entry" headers="d833784e50" data-title="Type">String</td>

              <td class="entry" headers="d833784e53" data-title="Description"><span class="ph" id="cardLastFour"><a name="cardLastFour"><!-- --></a>Last four digits on a card.</span></td>

              <td class="entry" headers="d833784e56" data-title="Available Version">56.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d833784e47" data-title="Property Name"><samp class="codeph apex_code">cardType</samp></td>

              <td class="entry" headers="d833784e50" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#cardTypeEnum"> ConnectApi.​CardType</a></td>

              <td class="entry" headers="d833784e53" data-title="Description">Credit card issuer.<ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">AmericanExpress</samp></li>
                  <li class="li"><samp class="codeph apex_code">DinersClub</samp></li>
                  <li class="li"><samp class="codeph apex_code">JCB</samp></li>
                  <li class="li"><samp class="codeph apex_code">Maestro</samp></li>
                  <li class="li"><samp class="codeph apex_code">MasterCard</samp></li>
                  <li class="li"><samp class="codeph apex_code">Visa</samp></li>
                </ul>
              </td>

              <td class="entry" headers="d833784e56" data-title="Available Version">56.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d833784e47" data-title="Property Name"><samp class="codeph apex_code">comments</samp></td>

              <td class="entry" headers="d833784e50" data-title="Type">String</td>

              <td class="entry" headers="d833784e53" data-title="Description">Details about a record added by a user. Maximum of 1,000 characters.</td>

              <td class="entry" headers="d833784e56" data-title="Available Version">56.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d833784e47" data-title="Property Name"><samp class="codeph apex_code">displayCardNumber</samp></td>

              <td class="entry" headers="d833784e50" data-title="Type">String</td>

              <td class="entry" headers="d833784e53" data-title="Description"><span class="ph" id="displayCardNumber"><a name="displayCardNumber"><!-- --></a>Card displayed
                  number</span></td>

              <td class="entry" headers="d833784e56" data-title="Available Version">56.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d833784e47" data-title="Property Name"><samp class="codeph apex_code">email</samp></td>

              <td class="entry" headers="d833784e50" data-title="Type">String</td>

              <td class="entry" headers="d833784e53" data-title="Description">Email address of the card holder.</td>

              <td class="entry" headers="d833784e56" data-title="Available Version">56.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d833784e47" data-title="Property Name"><samp class="codeph apex_code">expiryMonth</samp></td>

              <td class="entry" headers="d833784e50" data-title="Type">Integer</td>

              <td class="entry" headers="d833784e53" data-title="Description"><span class="ph" id="expiryMonth"><a name="expiryMonth"><!-- --></a>Card expiration month</span></td>

              <td class="entry" headers="d833784e56" data-title="Available Version">56.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d833784e47" data-title="Property Name"><samp class="codeph apex_code">expiryYear</samp></td>

              <td class="entry" headers="d833784e50" data-title="Type">Integer</td>

              <td class="entry" headers="d833784e53" data-title="Description"><span class="ph" id="expiryYear"><a name="expiryYear"><!-- --></a>Card expiration year</span></td>

              <td class="entry" headers="d833784e56" data-title="Available Version">56.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d833784e47" data-title="Property Name"><samp class="codeph apex_code">nickName</samp></td>

              <td class="entry" headers="d833784e50" data-title="Type">String</td>

              <td class="entry" headers="d833784e53" data-title="Description"><span class="ph" id="nickName"><a name="nickName"><!-- --></a>Optional card nickname</span></td>

              <td class="entry" headers="d833784e56" data-title="Available Version">56.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d833784e47" data-title="Property Name"><samp class="codeph apex_code">startMonth</samp></td>

              <td class="entry" headers="d833784e50" data-title="Type">Integer</td>

              <td class="entry" headers="d833784e53" data-title="Description"><span class="ph" id="startMonth"><a name="startMonth"><!-- --></a>Month when card becomes active </span></td>

              <td class="entry" headers="d833784e56" data-title="Available Version">56.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d833784e47" data-title="Property Name"><samp class="codeph apex_code">startYear</samp></td>

              <td class="entry" headers="d833784e50" data-title="Type">Integer</td>

              <td class="entry" headers="d833784e53" data-title="Description"><span class="ph" id="startYear"><a name="startYear"><!-- --></a>Year when card becomes active</span></td>

              <td class="entry" headers="d833784e56" data-title="Available Version">56.0</td>

            </tr>

          </tbody>

        </table>