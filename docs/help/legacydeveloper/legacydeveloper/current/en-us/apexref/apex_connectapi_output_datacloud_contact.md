---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: f21ad250f3fb985b4352e56728819e1e30e47e7bc23d2eda366e7a0b937b9c49
title: ConnectApi.DatacloudContact
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_datacloud_contact.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_datacloud_contact.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: a04f877efbfd09f1f8b03b036f8b902e37a4bd740f498f868995f2c1d88e9740
description: Information about a Data.com contact.
---
# ConnectApi.DatacloudContact

Information about a Data.com contact.

All contact information is visible for contacts that you purchased. If you have not purchased a contact, some of the fields will be hidden. Hidden fields are fully or partially hidden by asterisks “\*\*\*.”

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d939006e30">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d939006e32">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d939006e34">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d939006e36">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d939006e30" data-title="Property Name"><samp class="codeph apex_code">address</samp></td>
              <td class="entry" headers="d939006e32" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_address.htm#apex_connectapi_output_address" title="Address.">ConnectApi.Address</a></td>
              <td class="entry" headers="d939006e34" data-title="Description"><span class="ph" id="address"><a name="address"><!-- --></a>The contact’s business address.</span></td>
              <td class="entry" headers="d939006e36" data-title="Available Version">32.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d939006e30" data-title="Property Name"><samp class="codeph apex_code">companyId</samp></td>
              <td class="entry" headers="d939006e32" data-title="Type">String</td>
              <td class="entry" headers="d939006e34" data-title="Description"><span class="ph" id="companyId"><a name="companyId"><!-- --></a>A unique numerical identifier for the company where the contact works.
                  This is the Data.com identifier for a
                  company.</span></td>
              <td class="entry" headers="d939006e36" data-title="Available Version">32.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d939006e30" data-title="Property Name"><samp class="codeph apex_code">companyName</samp></td>
              <td class="entry" headers="d939006e32" data-title="Type">String</td>
              <td class="entry" headers="d939006e34" data-title="Description"><span class="ph" id="datacloudcontactcompanyName"><a name="datacloudcontactcompanyName"><!-- --></a>The company name where the contact works. </span></td>
              <td class="entry" headers="d939006e36" data-title="Available Version">32.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d939006e30" data-title="Property Name"><samp class="codeph apex_code">contactId</samp></td>
              <td class="entry" headers="d939006e32" data-title="Type">String</td>
              <td class="entry" headers="d939006e34" data-title="Description"><span class="ph" id="contactId"><a name="contactId"><!-- --></a>A unique numerical identifier for the contact. This is the Data.com
                  identifier for a contact.</span></td>
              <td class="entry" headers="d939006e36" data-title="Available Version">32.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d939006e30" data-title="Property Name"><samp class="codeph apex_code">department</samp></td>
              <td class="entry" headers="d939006e32" data-title="Type">String</td>
              <td class="entry" headers="d939006e34" data-title="Description">
                <span class="ph" id="department"><a name="department"><!-- --></a>The department in the company where the contact works. Here are some
                  possible departments.</span>
                <ul class="ul bulletList">
                  <li class="li">Engineering</li>

                  <li class="li">IT</li>

                  <li class="li">Marketing</li>

                  <li class="li">Sales</li>

                </ul>
              </td>
              <td class="entry" headers="d939006e36" data-title="Available Version">32.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d939006e30" data-title="Property Name"><samp class="codeph apex_code">email</samp></td>
              <td class="entry" headers="d939006e32" data-title="Type">String</td>
              <td class="entry" headers="d939006e34" data-title="Description"><span class="ph" id="email"><a name="email"><!-- --></a>The most current business email address for the contact.</span></td>
              <td class="entry" headers="d939006e36" data-title="Available Version">32.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d939006e30" data-title="Property Name"><samp class="codeph apex_code">firstName</samp></td>
              <td class="entry" headers="d939006e32" data-title="Type">String</td>
              <td class="entry" headers="d939006e34" data-title="Description"><span class="ph" id="firstName"><a name="firstName"><!-- --></a>The first name of the contact.</span></td>
              <td class="entry" headers="d939006e36" data-title="Available Version">32.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d939006e30" data-title="Property Name"><samp class="codeph apex_code">isInactive</samp></td>
              <td class="entry" headers="d939006e32" data-title="Type">Boolean</td>
              <td class="entry" headers="d939006e34" data-title="Description"><span class="ph" id="isInactive"><a name="isInactive"><!-- --></a>Whether this contact is active (true) or not (false). Inactive contacts
                  have out-of-date information in Data.com.</span></td>
              <td class="entry" headers="d939006e36" data-title="Available Version">32.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d939006e30" data-title="Property Name"><samp class="codeph apex_code">isOwned</samp></td>
              <td class="entry" headers="d939006e32" data-title="Type">Boolean</td>
              <td class="entry" headers="d939006e34" data-title="Description">Whether this contact is owned (true) or not (false).</td>
              <td class="entry" headers="d939006e36" data-title="Available Version">32.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d939006e30" data-title="Property Name"><samp class="codeph apex_code">lastName</samp></td>
              <td class="entry" headers="d939006e32" data-title="Type">String</td>
              <td class="entry" headers="d939006e34" data-title="Description"><span class="ph" id="lastName"><a name="lastName"><!-- --></a>The last name of the contact.</span></td>
              <td class="entry" headers="d939006e36" data-title="Available Version">32.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d939006e30" data-title="Property Name"><samp class="codeph apex_code">level</samp></td>
              <td class="entry" headers="d939006e32" data-title="Type">String</td>
              <td class="entry" headers="d939006e34" data-title="Description">
                <span class="ph" id="level"><a name="level"><!-- --></a>A human resource label that designates a person’s level in the company. Here
                  are some possible levels.</span>
                <ul class="ul bulletList">
                  <li class="li">C-Level</li>

                  <li class="li">Director</li>

                  <li class="li">Manager</li>

                  <li class="li">Staff</li>

                </ul>
              </td>
              <td class="entry" headers="d939006e36" data-title="Available Version">32.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d939006e30" data-title="Property Name"><samp class="codeph apex_code">phoneNumbers</samp></td>
              <td class="entry" headers="d939006e32" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_phone_Num.htm#apex_connectapi_output_phone_Num" title="Phone number.">ConnectApi.PhoneNumber</a></td>
              <td class="entry" headers="d939006e34" data-title="Description"><span class="ph" id="phoneNumbers"><a name="phoneNumbers"><!-- --></a>Telephone numbers for the contact, which can include direct-dial
                  business telephone numbers, mobile telephone numbers, and business headquarters
                  telephone numbers. The type of telephone number is also indicated.</span></td>
              <td class="entry" headers="d939006e36" data-title="Available Version">32.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d939006e30" data-title="Property Name"><samp class="codeph apex_code">title</samp></td>
              <td class="entry" headers="d939006e32" data-title="Type">String</td>
              <td class="entry" headers="d939006e34" data-title="Description"><span class="ph" id="title"><a name="title"><!-- --></a>The title of the contact, such as CEO or Vice President.</span></td>
              <td class="entry" headers="d939006e36" data-title="Available Version">32.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d939006e30" data-title="Property Name"><samp class="codeph apex_code">updatedDate</samp></td>
              <td class="entry" headers="d939006e32" data-title="Type">Datetime</td>
              <td class="entry" headers="d939006e34" data-title="Description"><span class="ph" id="updatedDate"><a name="updatedDate"><!-- --></a>The date of the most recent change to this contact’s
                  information.</span></td>
              <td class="entry" headers="d939006e36" data-title="Available Version">32.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.DatacloudContacts](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_datacloud_contact_collection.htm "Lists all contacts that were purchased in the specific order, page URLs, and the number of contacts in the order.")