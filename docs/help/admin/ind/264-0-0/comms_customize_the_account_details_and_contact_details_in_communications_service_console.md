---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1af1222ea2f48d1f992072fc073a0c822d5f782780c7757dd9253cadcae0ad75
title: Customize the Account and Contact Details for an Account in Communications Service Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_customize_the_account_details_and_contact_details_in_communications_service_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_customize_the_account_details_and_contact_details_in_communications_service_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6c1dc43b657a018a8ebb41907a864b89e29a6f0065c455c182dd19b95abb3d2
description: Customize the account and contact details that appear for an account by customizing the relevant FlexCards and their data sources. To view and modify OmniStudio content—including FlexCards and their data sources—from the designers, you must install Salesforce Industries Communications, Media, and Energy (CME).
products:
  - Communications
release: "264"
---
# Customize the Account and Contact Details for an Account in Communications Service Console

Customize the account and contact details that appear for an account by customizing the relevant FlexCards and their data sources. To view and modify OmniStudio content—including FlexCards and their data sources—from the designers, you must install Salesforce Industries Communications, Media, and Energy (CME).

1. To customize the account details, customize the SFIAccountDetails FlexCard and the sfi\_FetchContactDetails Integration Procedure.
    
    The default configuration shows the account name. The required input is the Account ID.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:14.285714285714285%">
              <col style="width:14.285714285714285%">
              <col style="width:14.285714285714285%">
              <col style="width:14.285714285714285%">
              <col style="width:14.285714285714285%">
              <col style="width:14.285714285714285%">
              <col style="width:14.285714285714285%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82217e59">FlexCard</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82217e62">Data Source</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82217e65">Sample Input</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82217e68">Sample Output</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82217e71">Data Source Output Field Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82217e75">Salesforce Field Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82217e78">Used In</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="FlexCard" class="slds-cell-wrap" style="vertical-align:top;" headers="d82217e59 ">SFIAccountDetails </td>

                <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d82217e62 ">sfi_FetchContactDetails (Integration Procedure)</td>

                <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d82217e65 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
"ContextId" : "001B000001RUBsBIAX"
}</code></pre>
                </td>

                <td data-label="Sample Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d82217e68 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
  "CallerDetails": {
    "Title" : "Mrs"
    "Name": "Sakshi",
    "MailingStreet": "302, 3RD FLOOR, ESTELLA ORNATE, 10th main",
    "MailingState": "Karnataka",
    "AccountType": "Customer",
    "Birthdate": "2012-10-10",
    "LastName": "21July",
    "MailingCity": "BANGALORE",
    "MailingPostalCode": "560102",
    "FirstName": "Sakshi",
    "Phone": "8765678778",
    "Email": "k@k.com",
    "BillingAddress": "302, 3RD FLOOR, ESTELLA ORNATE, 10th main BANGALORE Karnataka 560102",
   "AccountType": "Customer"
  }</code></pre>
                </td>

                <td data-label="Data Source Output Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d82217e71 ">
                  <ul>
                    <li>
                      <p>Title</p>
                    </li>

                    <li>
                      <p>Name</p>
                    </li>

                    <li>
                      <p>MailingStreet</p>
                    </li>

                    <li>
                      <p>Birthdate</p>
                    </li>

                    <li>
                      <p>Email</p>
                    </li>

                    <li>
                      <p>FirstName</p>
                    </li>

                    <li>
                      <p>LastName</p>
                    </li>

                    <li>
                      <p>MailingCity</p>
                    </li>

                    <li>
                      <p>MailingPostalCode</p>
                    </li>

                    <li>
                      <p> MailingState</p>
                    </li>

                    <li>
                      <p>Phone</p>
                    </li>

                    <li>
                      <p> BillingAddress</p>
                    </li>

                    <li>
                      <p>AccountType</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Salesforce Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d82217e75 ">
                  <ul>
                    <li>
                      <p>Contact Title</p>
                    </li>

                    <li>
                      <p>Contact Name</p>
                    </li>

                    <li>
                      <p>Contact MailingStreet</p>
                    </li>

                    <li>
                      <p>Contact Birthdate</p>
                    </li>

                    <li>
                      <p>Contact Email</p>
                    </li>

                    <li>
                      <p>Contact FirstName</p>
                    </li>

                    <li>
                      <p>Contact LastName</p>
                    </li>

                    <li>
                      <p>Contact MailingCity</p>
                    </li>

                    <li>
                      <p>Contact MailingPostalCode</p>
                    </li>

                    <li>
                      <p>Contact MailingState</p>
                    </li>

                    <li>
                      <p>Contact OtherPhone</p>
                    </li>

                    <li>
                      <p>Concatenation of Contact MailingStreet, Contact MailingCity, Contact MailingState, and Contact MailingPostalCode</p>
                    </li>

                    <li>
                      <p>Type of the account associated with the contact</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d82217e78 ">Left column of the Account 360 page</td>

              </tr>
            </tbody>
          </table>
2. To customize the contact details, customize the SFIContactDetailsCard FlexCard and the sfi\_FetchContactDetails Integration Procedure.
    
    The default configuration shows these contact details:
    
    - Contact name
    - Contact phone number
    - Contact email address
    - Contact address
    
    The default configuration also allows you to launch these actions:
    
    - Check Serviceability
    - Edit Customer Details
    
    The required input is the Account ID.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:14.285714285714285%">
              <col style="width:14.285714285714285%">
              <col style="width:14.285714285714285%">
              <col style="width:14.285714285714285%">
              <col style="width:14.285714285714285%">
              <col style="width:14.285714285714285%">
              <col style="width:14.285714285714285%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82217e329">FlexCard</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82217e331">Data Source</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82217e333">Sample Input</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82217e335">Sample Output</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82217e337">Data Source Output Field Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82217e339">Salesforce Field Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d82217e341">Used In</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="FlexCard" class="slds-cell-wrap" style="vertical-align:top;" headers="d82217e329 ">SFIContactDetailsCard </td>
                <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d82217e331 ">sfi_FetchContactDetails (Integration Procedure)</td>
                <td data-label="Sample Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d82217e333 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
"ContextId" : "001B000001RUBsBIAX"
}</code></pre>
                </td>
                <td data-label="Sample Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d82217e335 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
  "CallerDetails": {
    "Title" : "Mrs"
    "Name": "Sakshi",
    "MailingStreet": "302, 3RD FLOOR, ESTELLA ORNATE, 10th main",
    "MailingState": "Karnataka",
    "AccountType": "Customer",
    "Birthdate": "2012-10-10",
    "LastName": "21July",
    "MailingCity": "BANGALORE",
    "MailingPostalCode": "560102",
    "FirstName": "Sakshi",
    "Phone": "8765678778",
    "Email": "k@k.com",
    "BillingAddress": "302, 3RD FLOOR, ESTELLA ORNATE, 10th main BANGALORE Karnataka 560102",
   "AccountType": "Customer"
  }</code></pre>
                </td>
                <td data-label="Data Source Output Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d82217e337 ">
                  <ul>
                    <li>
                      <p>Title</p>
                    </li>
                    <li>
                      <p>Name</p>
                    </li>
                    <li>
                      <p>MailingStreet</p>
                    </li>
                    <li>
                      <p>Birthdate</p>
                    </li>
                    <li>
                      <p>Email</p>
                    </li>
                    <li>
                      <p>FirstName</p>
                    </li>
                    <li>
                      <p>LastName</p>
                    </li>
                    <li>
                      <p>MailingCity</p>
                    </li>
                    <li>
                      <p>MailingPostalCode</p>
                    </li>
                    <li>
                      <p> MailingState</p>
                    </li>
                    <li>
                      <p>Phone</p>
                    </li>
                    <li>
                      <p> BillingAddress</p>
                    </li>
                    <li>
                      <p>AccountType</p>
                    </li>
                  </ul>
                </td>
                <td data-label="Salesforce Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d82217e339 ">
                  <ul>
                    <li>
                      <p>Contact Title</p>
                    </li>
                    <li>
                      <p>Contact Name</p>
                    </li>
                    <li>
                      <p>Contact MailingStreet</p>
                    </li>
                    <li>
                      <p>Contact Birthdate</p>
                    </li>
                    <li>
                      <p>Contact Email</p>
                    </li>
                    <li>
                      <p>Contact FirstName</p>
                    </li>
                    <li>
                      <p>Contact LastName</p>
                    </li>
                    <li>
                      <p>Contact MailingCity</p>
                    </li>
                    <li>
                      <p>Contact MailingPostalCode</p>
                    </li>
                    <li>
                      <p>Contact MailingState</p>
                    </li>
                    <li>
                      <p>Contact OtherPhone</p>
                    </li>
                    <li>
                      <p>Concatenation of Contact MailingStreet, Contact MailingCity, Contact MailingState, and Contact MailingPostalCode</p>
                    </li>
                    <li>
                      <p>Type of the account associated with the contact</p>
                    </li>
                  </ul>
                </td>
                <td data-label="Used In" class="slds-cell-wrap" style="vertical-align:top;" headers="d82217e341 ">Left column of the Account 360 page</td>
              </tr>
            </tbody>
          </table>
3. To customize the account details for business card, customize the SFIBusinessCustomerCardSMBConsole FlexCard and the sfi\_AccountContactDetailsSMBConsole Integration Procedure.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:12.5%">
              <col style="width:12.5%">
              <col style="width:12.5%">
              <col style="width:12.5%">
              <col style="width:12.5%">
              <col style="width:12.5%">
              <col style="width:12.5%">
              <col style="width:12.5%">
            </colgroup>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">SFIBusinessCustomerCardSMBConsole</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">sfi_AccountContactDetailsSMBConsole</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
"recordId" : "001B000001RUBsBIAX"
}
</code></pre>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json"> {
  "InteractionDetails": {
    "CalculatedInteractionId": "0u3RO00000000D0",
    "InteractionType": "engagement"
  },
  "response": {
    "Contact": {
      "LastName": "21July",
      "Phone": "+919003120733",
      "FirstName": "Sakshi",
      "Email": "k@k.com",
      "Role": "Procurement Manager"
    },
    "Account": {
      "Name": "Sakshis 21Ju",
      "BillingPostCode": "517247",
      "BillingState": "Karnataka",
      "PhotoUrl": "/services/images/photo/001B000001RUBsBIAX",
      "Website": "https://www.northern-outfitters.com",
      "EmployeesCount": 200,
      "Rating": "Excellent",
      "BillingStreet": "302, 3RD FLOOR, ESTELLA ORNATE",
      "BillingCity": "BANGALORE",
      "BillingCountry": "India",
      "Industry": "Communications"
    }
  }
}</code></pre>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Parent Card</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <ul>
                    <li>
                      <p>LastName</p>
                    </li>

                    <li>
                      <p>Phone</p>
                    </li>

                    <li>
                      <p>FirstName</p>
                    </li>

                    <li>
                      <p>Email</p>
                    </li>

                    <li>
                      <p>Role</p>
                    </li>

                    <li>
                      <p>Name</p>
                    </li>

                    <li>
                      <p>BillingPostCode</p>
                    </li>

                    <li>
                      <p>BillingState</p>
                    </li>

                    <li>
                      <p>Website</p>
                    </li>

                    <li>
                      <p>EmployeesCount</p>
                    </li>

                    <li>
                      <p>Rating</p>
                    </li>

                    <li>
                      <p>BillingStreet</p>
                    </li>

                    <li>
                      <p>BillingCity</p>
                    </li>

                    <li>
                      <p>BillingCountry</p>
                    </li>

                    <li>
                      <p>Industry</p>
                    </li>

                  </ul>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <ul>
                    <li>
                      <p>Contact Last Name</p>
                    </li>

                    <li>
                      <p>Contact OtherPhone</p>
                    </li>

                    <li>
                      <p>Contact FirstName</p>
                    </li>

                    <li>
                      <p>Contact Email</p>
                    </li>

                    <li>
                      <p>Contact Title</p>
                    </li>

                    <li>
                      <p>Contact Name</p>
                    </li>

                    <li>
                      <p>Account BillingPostalCode</p>
                    </li>

                    <li>
                      <p>Account Billing State</p>
                    </li>

                    <li>
                      <p>Account Website</p>
                    </li>

                    <li>
                      <p>Account NumberOfEmployees</p>
                    </li>

                    <li>
                      <p>Account Rating</p>
                    </li>

                    <li>
                      <p>Account Billing Street</p>
                    </li>

                    <li>
                      <p>Account Billing City</p>
                    </li>

                    <li>
                      <p>Account Billing Country</p>
                    </li>

                    <li>
                      <p>Account Industry</p>
                    </li>

                  </ul>
                </td>

                <td class="slds-cell-wrap" style="vertical-align:top;">Left column of the Account 360 page</td>

              </tr>
            </tbody>
          </table>