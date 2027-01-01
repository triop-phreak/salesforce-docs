---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ade72e131587f1e72fa61753bbf2c3c5658833f8cc5fadc5ed2886a07696f0f7
title: Fields for Business Data (USA)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_reference_fields_data_layers_business.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_reference_fields_data_layers_business.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a96d0a5fe3f2b687ca3e56ba215459c7aa08155c6fc7b3fa1b3c3cf81dc307e9
description: Drum up more business when you make the most of public US business data available in Salesforce Maps. Filter and plot data layers that help you identify sales and service opportunities relevant to your business efforts.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Fields for Business Data (USA)

Drum up more business when you make the most of public US business data available in Salesforce Maps. Filter and plot data layers that help you identify sales and service opportunities relevant to your business efforts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

Salesforce Maps works with data providers that supply business data. Periodically, these providers update their data, which means that your data layers reflect those updates. If the providers change their data formats, Salesforce Maps includes new data layers for you to plot on the map. Salesforce Maps can update, replace, or remove business data at any time.

The US Government developed the Standard Industrial Classification (SIC). Database101 extends each SIC code with three extra digits. SIC classifies the activity at the business location.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Business Data Fields (USA)">
        <caption>Business Data Fields (USA)</caption>
        <colgroup>
          <col style="width:24.096385542168672%">
          <col style="width:75.90361445783131%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4228e69">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4228e72">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">7-digit SIC</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The full-length Standard Industrial Classification (SIC) code.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Company: Employer Identification Number (EIN)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">
              <p>The 9-digit ID that the IRS assigns to US businesses. Also known as:</p>
              <ul>
                <li>Federal Employer Identification Number (FEIN)</li>
                <li>Federal Tax Identification Number</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Company: Fortune 1000 Branches</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">Branches of the Fortune 1000.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Company: Fortune 1000 Rank</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The company's numeric rank in the Fortune 1000.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Company: Immediate Parent Company City</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The city of the business's immediate parent company.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Company: Immediate Parent Company Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The name of the business's immediate parent company.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Company: Immediate Parent Company State</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The state of the business's immediate parent company.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Company: Location Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The type of location: headquarters or branch.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Company: Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The name of the company.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Company: Number of Linked Locations</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">Number of linked locations.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Company: Stock Exchange</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The stock exchange where the company's stock trades.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Company: Ticker Symbol</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">Shows that the company issues stock or belongs to a publicly traded company.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Company: Total Employees (Corporate)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The number of people the business employs at all of its branches, divisions,
              and subsidiaries. The number appears on single-location and headquarters records. This
              number isn't the sum of Number of Employees, Location values of other members in the
              corporate family. For businesses with one location, this value matches Number of
              Employees, Location. The provider models some values.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Company: Total Employees (Location)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The number of employees at this location. The provider models some values.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Company: Ultimate Parent Company City</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The city of the business's parent company.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Company: Ultimate Parent Company Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The name of the business's parent company.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Company: Ultimate Parent Company State</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The state of the business's parent company.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Company: Website</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The website of the company.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Company: Year Established</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The company's founding year.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Company: Years in Business (Range)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The standardized range for the number of years the company is in business.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Contact: Area Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">Area code of the phone number.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Contact: Email</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The email address of the listed contact at or owner of the company.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Contact: Fax Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">A fax number for the business.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Contact: First Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The first name of the listed contact at the company.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Contact: Full Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The full name of the listed contact at the company.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Contact: Gender</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The gender of the contact at the company.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Contact: Last Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The last name of the listed contact at or owner of the company.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Contact: Middle Initial</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The middle initial of the listed contact at the company.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Contact: Phone Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">A phone number for the business.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Contact: Prefix</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The prefix of the listed contact at or owner of the company. For example, Mr., Ms.,
              Dr., or Rev.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Contact: Reported Job Title</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The job title of the listed contact at or owner of the company as reported by the
              company.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Contact: Standardized Job Title</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The standardized job title of the listed contact at or owner of the company.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Contact: Suffix</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The suffix of the listed contact at or owner of the company.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Credit: Capacity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The maximum credit the model recommends for the business. The model excludes credit
              bureau data. Don’t use this information to make a credit decision.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Credit: Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The company's credit rating as a letter grade. Modeled using a
              proprietary calculation that excludes credit bureau data. Don’t use this information to make
              a credit decision.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Credit: Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The description of the credit rating of the company.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Credit: Score</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The credit score of the company. Modeled using a proprietary calculation that excludes
              credit bureau data. Don’t use this information to make a credit decision.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Expenses: Accounting</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">Estimated business expenditure on accounting services.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Expenses: Advertising</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">Estimated business expenditure on advertising.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Expenses: Business Insurance</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">Estimated business expenditure on insurance.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Expenses: Legal</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">Estimated business expenditure on legal services.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Expenses: Office Equipment</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">Estimated business expenditure on office equipment.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Expenses: Rent</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">Estimated business expenditure on rent.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Expenses: Technology</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">Estimated business expenditure on technology.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Expenses: Telecom</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">Estimated business expenditure on telecommunication services and equipment.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Expenses: Utilities</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">Estimated business expenditure on utilities.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Flag: Email Availability</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">Shows whether the contact has an email address.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Flag: Female Owned</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">Shows woman-owned status for the business.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Flag: Fortune 1000</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">Shows whether the company is listed in the Fortune 1000.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Flag: Franchise</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">Shows whether the company is part of a franchise.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Flag: Home-Based Business</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">Shows that the business is home-based.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Flag: Manufacturing Location</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">Shows that this location manufactures goods.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Flag: Non-Profit</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">Indication of a not-for-profit organization.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Flag: Public Ownership</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">Shows that the company issues stock or belongs to a publicly traded company.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Flag: Small Business</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">Shows whether the company is a small business.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Location: 4-Digit ZIP</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The 4-digit ZIP code extension.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Location: Carrier Route</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">A code identifying the individual mail carrier for mail delivery. If the business has
              both a physical and a mailing address, this code applies to the mailing address.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Location: City</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The company's city.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Location: Core-Based Statistical Area (CBSA)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The name of the metropolitan area as defined by the United States Office of Management
              and Budget (OMB). Previously known as Metropolitan Statistical Areas (MSAs).</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Location: County Code (FIPS)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The company's county code. Modeled using a proprietary
              calculation that excludes credit bureau data. Don’t use this information to make a credit
              decision.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Location: County Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The company's county.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Location: Delivery Point</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The digit assigned to every mailbox for all addresses in the US Postal Service. For
              example, apartments and office buildings.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Location: Delivery Point Check Digit</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The digit assigned to every mailbox for all addresses in the US Postal Service. For
              example, apartments and office buildings.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Location: Geo Match Level</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The degree of accuracy for the address down to the ZIP code level.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Location: Population of City (2010)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The 2010 population estimate for the metropolitan area.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Location: Square Footage</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The area of the company workspace measured in square feet.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Location: State</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">2-digit Federal Information Processing Standard (FIPS) state code.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Location: Street Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The street address of the company.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Location: Time Zone</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The time zone of the company.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Location: Total Personal Computers (PC)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The range of personal computers at this location.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Location: ZIP Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The 5-digit ZIP code.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Mailing: 4-Digit ZIP</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The 4-digit ZIP code extension.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Mailing: Carrier Route</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">A code identifying the individual mail carrier for mail delivery. If the business has
              both a physical and a mailing address, this code applies to the mailing address.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Mailing: City</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The name of the city or town where the business receives mail.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Mailing: Delivery Point</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The digit assigned to every mailbox for all addresses in the US Postal Service. For
              example, apartments and office buildings.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Mailing: Delivery Point Check Digit</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The digit assigned to every mailbox for all addresses in the US Postal Service. For
              example, apartments and office buildings.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Mailing: Mail Deliverability</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">Shows the risk that mail sent to the address can be missorted,
              undelivered, delayed, or destroyed.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Mailing: Sectional Center Facility (SCF)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The US Postal Service (USPS) Processing and Distribution Center (P&amp;DC) for
              the business mailing address.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Mailing: State</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The standard 2-character USPS abbreviation for the state where the business receives
              mail.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Mailing: Street Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The business mailing address. It can be a street address, a PO box number, a PO drawer
              number, or a Rural Route number.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Mailing: ZIP Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The 5-digit ZIP code.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">NAICS: Level 1 - Sector</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The industry sector associated with the two-digit North American Industry
              Classification System (NAICS) code used by the federal government to classify businesses by
              industry.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">NAICS: Level 1 - Sector Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The industry sector code associated with the 2-digit North American Industry
              Classification System (NAICS) code used by the federal government to classify businesses by
              industry.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">NAICS: Level 2 - Subsector</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The industry subsector associated with the 3-digit North American Industry
              Classification System (NAICS) code used by the federal government to classify businesses by
              industry.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">NAICS: Level 2 - Subsector Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The industry subsector code associated with the 3-digit North American Industry
              Classification System (NAICS) code used by the federal government to classify businesses by
              industry.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">NAICS: Level 3 - Industry Group</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The industry group associated with the 4-digit North American Industry Classification
              System (NAICS) code used by the federal government to classify businesses by
              industry.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">NAICS: Level 3 - Industry Group Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The industry group code associated with the 4-digit North American Industry
              Classification System (NAICS) code used by the federal government to classify businesses by
              industry.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">NAICS: Level 4 - North American Industry</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The North American Industry associated with the 5-digit North American Industry
              Classification System (NAICS) code used by the federal government to classify businesses by
              industry.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">NAICS: Level 4 - North American Industry Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The North American Industry code associated with the 5-digit North American Industry
              Classification System (NAICS) code used by the federal government to classify businesses by
              industry.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">NAICS: Level 5 - US Industry</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The US industry associated with the six-digit North American Industry Classification
              System (NAICS) code used by the federal government to classify businesses by
              industry.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">NAICS: Level 5 - US Industry Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The US industry code associated with the 6-digit North American Industry
              Classification System (NAICS) code used by the federal government to classify businesses by
              industry.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Sales: Range (USD)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The range of total annual sales for this business. The provider models this element
              for most businesses in the database.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">Sales: Total (USD)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The total annual sales for this business. The provider models this element for most
              businesses in the database.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">SIC: Level 1 - Division</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The industry for the lettered SIC division.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">SIC: Level 1 - Division Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The code for the lettered SIC division.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">SIC: Level 2 - Major Group</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The industry for the 2-digit SIC major group.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">SIC: Level 2 - Major Group Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The code for the 2-digit SIC major group.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">SIC: Level 3 - Industry Group</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The industry for the 3-digit SIC industry group.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">SIC: Level 3 - Industry Group Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The code for the 3-digit SIC industry group.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">SIC: Level 4 - Industry</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The industry for the 4-digit SIC number.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e69 ">SIC: Level 4 - Industry Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4228e72 ">The code for the 4-digit SIC number.</td>

          </tr>
        </tbody>
      </table>