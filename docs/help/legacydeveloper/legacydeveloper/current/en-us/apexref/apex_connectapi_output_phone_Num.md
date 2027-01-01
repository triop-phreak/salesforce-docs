---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: cbd89c4a712ef79b5bc0008902291ea74530fce5fc5e45a99340a7b123518eaa
title: ConnectApi.PhoneNumber
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_phone_Num.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_phone_Num.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2fbfccb1afe4bf7d21338de9635e940cbbe423b934f01f917b7511bee7e4c23
description: Phone number.
---
# ConnectApi.PhoneNumber

Phone number.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1135462e47">Name</th>

              <th class="featureTableHeader vertical-align-top " id="d1135462e50">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d1135462e53">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d1135462e56">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1135462e47" data-title="Name"><samp class="codeph apex_code">label</samp></td>

              <td class="entry" headers="d1135462e50" data-title="Type">String</td>

              <td class="entry" headers="d1135462e53" data-title="Description">A localized string indicating the phone type.</td>

              <td class="entry" headers="d1135462e56" data-title="Available Version">30.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1135462e47" data-title="Name"><samp class="codeph apex_code">phoneNumber</samp></td>

              <td class="entry" headers="d1135462e50" data-title="Type">String</td>

              <td class="entry" headers="d1135462e53" data-title="Description">Phone number.</td>

              <td class="entry" headers="d1135462e56" data-title="Available Version">28.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1135462e47" data-title="Name"><samp class="codeph apex_code">phoneType</samp></td>

              <td class="entry" headers="d1135462e50" data-title="Type">String</td>

              <td class="entry" headers="d1135462e53" data-title="Description">Phone type. Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">Fax</samp></li>

                  <li class="li"><samp class="codeph nolang">Mobile</samp></li>

                  <li class="li"><samp class="codeph nolang">Work</samp></li>

                </ul>
                <p class="p">These values are not localized.</p>
              </td>

              <td class="entry" headers="d1135462e56" data-title="Available Version">30.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1135462e47" data-title="Name"><samp class="codeph apex_code">type</samp></td>

              <td class="entry" headers="d1135462e50" data-title="Type">String</td>

              <td class="entry" headers="d1135462e53" data-title="Description"> This property is not available after version 29.0. Use the <samp class="codeph apex_code">phoneType</samp> property instead. Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">Fax</samp></li>

                  <li class="li"><samp class="codeph nolang">Mobile</samp></li>

                  <li class="li"><samp class="codeph nolang">Work</samp></li>

                </ul>
                <p class="p">These values are not localized.</p>
              </td>

              <td class="entry" headers="d1135462e56" data-title="Available Version">28.0–29.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [ConnectApi.DatacloudCompany](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_datacloud_company.htm "Information about a Data.com company.")
- [ConnectApi.DatacloudContact](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_datacloud_contact.htm "Information about a Data.com contact.")
- [ConnectApi.UserDetail](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_detail.htm "Details about a user in an org.")