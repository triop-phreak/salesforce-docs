---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 2cbabeff4f584610bbd6f1977762bc708d9bc48133fc326e7fc87ccc447a1825
title: ConnectApi.PriceAdjustmentTier
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_price_adjustment_tier.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_price_adjustment_tier.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 161a69146bd002be395cb5bc3ee4bd51e90e09f00e3f063239ac3b1a668567d0
description: Price adjustment tier.
---
# ConnectApi.PriceAdjustmentTier

Price adjustment tier.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1145936e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d1145936e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d1145936e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d1145936e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1145936e27" data-title="Property Name"><samp class="codeph apex_code">adjustmentType</samp></td>
              <td class="entry" headers="d1145936e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#priceAdjustmentTierType"><samp class="codeph apex_code">ConnectApi.​PriceAdjustment​TierType</samp></a></td>
              <td class="entry" headers="d1145936e31" data-title="Description">Type of price adjustment for the tier. Values are:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph nolang">AmountBasedAdjustment</samp>—Price is adjusted by a specified amount.
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">PercentageBasedAdjustment</samp>—Price is adjusted by a specified percentage.
                  </li>
                </ul>
              </td>
              <td class="entry" headers="d1145936e33" data-title="Available Version">49.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1145936e27" data-title="Property Name"><samp class="codeph apex_code">adjustmentValue</samp></td>
              <td class="entry" headers="d1145936e29" data-title="Type">String</td>
              <td class="entry" headers="d1145936e31" data-title="Description">Adjustment value of the tier.</td>
              <td class="entry" headers="d1145936e33" data-title="Available Version">49.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1145936e27" data-title="Property Name"><samp class="codeph apex_code">id</samp></td>
              <td class="entry" headers="d1145936e29" data-title="Type">String</td>
              <td class="entry" headers="d1145936e31" data-title="Description">ID of the price adjustment tier.</td>
              <td class="entry" headers="d1145936e33" data-title="Available Version">49.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1145936e27" data-title="Property Name"><samp class="codeph apex_code">lowerBound</samp></td>
              <td class="entry" headers="d1145936e29" data-title="Type">String</td>
              <td class="entry" headers="d1145936e31" data-title="Description">Lower limit of the tier.</td>
              <td class="entry" headers="d1145936e33" data-title="Available Version">49.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1145936e27" data-title="Property Name"><samp class="codeph apex_code">tierUnitPrice</samp></td>
              <td class="entry" headers="d1145936e29" data-title="Type">String</td>
              <td class="entry" headers="d1145936e31" data-title="Description">Unit price of the tier.</td>
              <td class="entry" headers="d1145936e33" data-title="Available Version">49.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1145936e27" data-title="Property Name"><samp class="codeph apex_code">upperBound</samp></td>
              <td class="entry" headers="d1145936e29" data-title="Type">String</td>
              <td class="entry" headers="d1145936e31" data-title="Description">Upper limit of the tier.</td>
              <td class="entry" headers="d1145936e33" data-title="Available Version">49.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.PriceAdjustmentSchedule](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_price_adjustment_schedule.htm "Price adjustment schedule.")