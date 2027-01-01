---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5868c481f444f6d06c6b4cace06fb0c01ece4526ac17ca04532306c7af5a9ab7
title: Data Extension Data Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_data_extension_data_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_data_extension_data_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b42edd41bf8d3197a4e84e16e27a15e55f85bd6524d24481628280a0f436cb0
description: When you create a column in a data extension in Marketing Cloud Engagement, select one of these data types.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Data Extension Data Types

When you create a column in a data extension in Marketing Cloud Engagement, select one of these data types.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30514e41">Data Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30514e44">Accepted Input</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30514e47">Notes</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d30514e41 ">Text</td>

          <td data-label="Accepted Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d30514e44 ">A combination of letters, numbers, and spaces, up to 4,000 characters</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d30514e47 ">
            <ul>
              <li>You can increase the length of a text field, but you can’t decrease it.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d30514e41 ">Number</td>

          <td data-label="Accepted Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d30514e44 ">An integer between -2,147,483,648 and 2,147,483,648</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d30514e47 ">
            <ul>
              <li>You can’t import decimal values into a column with the Number data type. To import a
                decimal value, use the Decimal data type.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d30514e41 ">Date</td>

          <td data-label="Accepted Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d30514e44 ">A date between 01/01/1753 and 12/31/9999 23:59:59.998</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d30514e47 ">
            <ul>
              <li>Various formats are accepted, such as 1/1/2025 or January 1, 2025.</li>

              <li>Use an AMPscript function to format. See <a href="https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-date-time/mc-ampscript-reference-date-time.html" target="_blank">AMPscript Date &amp; Time Functions</a>.</li>

              <li>All dates are stored in mm/dd/yyyy format. Marketing Cloud Engagement
                automatically updates dates entered in a different format.</li>

              <li>Marketing Cloud Engagement generates dates in US Central Standard Time unless
                documented otherwise.</li>

              <li>You can add a time value in hh:mm:ss.sss format after the date, such as
                11/16/2025 18:24:02.718.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d30514e41 ">Boolean</td>

          <td data-label="Accepted Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d30514e44 ">
            <p>True values: 1, Y, Yes, true</p>
            <p style="margin-bottom:0;">False values: 0, N, No, false</p>
          </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d30514e47 ">None</td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d30514e41 ">Email</td>

          <td data-label="Accepted Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d30514e44 ">An email address</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d30514e47 ">
            <ul>
              <li>This field is required to send an email to a data extension.</li>

              <li>The username part can be up to 100 characters long. In total, the email address,
                including the domain name, can be up to 254 characters long.</li>

              <li>During an import or API insertion, the system checks the syntax and validity of
                the email address. If the syntax is incorrect or the email address isn’t valid, an
                error is shown.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d30514e41 ">Phone</td>

          <td data-label="Accepted Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d30514e44 ">A phone number</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d30514e47 ">
            <ul>
              <li>The Phone data type accepts 15-digit strings. During an import or API insertion,
                nondigit characters are removed. These examples are acceptable:<ul>
                  <li>555-555-5555</li>

                  <li>1-555-555-5555</li>

                  <li>1-(555)-555-5555</li>

                  <li>(555)-555-5555</li>

                  <li>11555555555</li>

                  <li>111555555555</li>

                </ul>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d30514e41 ">Decimal</td>

          <td data-label="Accepted Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d30514e44 ">A number with a decimal point</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d30514e47 ">
            <ul>
              <li>
                <p>When you define a decimal field, the total number of digits is called precision, and the
                  number of digits after the decimal point is called scale. The first field is precision,
                  and the second field is scale.</p>
                <p>The precision can’t exceed 38 digits, and the scale can’t exceed 17 digits. For
                  example, you define a decimal field with a length of 8.2. The maximum number of
                  digits the field can hold is 8, with 2 digits after the decimal point and up to
                  6 digits before the decimal. If your import doesn’t declare the scale, the
                  decimals are always filled with 0s—in this example, 2 digits.</p>
              </li>

              <li>Examples of acceptable numbers for a length of 8.2 include:<ul>
                  <li>123456.78 (imported as 123456.78)</li>

                  <li>123456 (imported as 123456.00)</li>

                  <li>12.34 (imported as 12.34)</li>

                  <li>1234 (imported as 1234.00)</li>

                  <li>0.12 (imported as 0.12)</li>

                  <li>12 (imported as 12.00)</li>

                </ul>
                <p>To include more digits on the left side of the decimal point, reduce the
                  scale. For example, if you define a decimal field with a length of 23.15, the
                  total number of digits is 23, with 15 digits after the decimal point and up to 8
                  digits before the decimal.</p>
              </li>

              <li>Examples of acceptable numbers for a length of 23.15 include:<ul>
                  <li>12345678.012345678912345 (imported as 12345678.012345678912345)</li>

                  <li>12345678.0 (imported as 12345678.000000000000000)</li>

                  <li>0.123456789123456 (imported as 0.123456789123456)</li>

                </ul>
              </li>

              <li>You can't alter the length of a decimal field after you create the field.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d30514e41 ">Locale</td>

          <td data-label="Accepted Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d30514e44 ">An ISO language and country code</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d30514e47 ">
            <ul>
              <li>A two-character country code is required. You can enter up to five characters to
                account for the language. For example, a resident of the United States who speaks
                English receives the EN-US Locale value.</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>