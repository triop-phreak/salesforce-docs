---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76688123356f51d7163caab8bb7cb86e7d335791c75f1778314b9d939eaa6a8b
title: SPI Customer Search Layout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/retail-cloud/guides/spi-customer-search-layout.md
canonical_url: https://developer.salesforce.com/docs/commerce/retail-cloud/guide/spi-customer-search-layout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 742275b0f661602e9a1add92884948e16887a2c71cecd049820a123acef4f386
products:
  - Retail
---
# SPI Customer Search Layout

Search for a customer in the Point of Sale app with either a default or a customized layout. Find a customer via first name, last name, email address, and phone number.

To make it easier to find customers, Salesforce uses a customer-specific information system (SPI). This allows businesses to use their own customer records instead of Salesforce. There's also additional configuration needed in CMS that involves correctly mapping Point of Sale fields. If the fields are incorrectly configured, this results in a failure to search for the right customer.

## Prerequisites

- Modern POS App Build: 8.8.1 and later
- Platform Support: iPhone & iPad
- Offline Support: no

## Configure Point of Sale CMS for SPI Searches

1. In your custom external system, configure the [Clienteling SPI](https://developer.salesforce.com/docs/commerce/retail-cloud/references/clienteling-spi?meta=Summary). For more information on APIs and SPIs, refer to [Point of Sale API, SPI, and Webhook Overview](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/retail-cloud-api-spi-webhook-specs.html).

2. In CMS, create a Customer Search layout. See [Set Up a Clienteling Layout](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_clienteling.htm&type=5) in _Salesforce Help_.

3. Edit a cell by clicking inside it.

4. From the toolbar menu, go to **Cell Content** | **Form Element**.

5. For Field, enter the corresponding Point of Sale field value. For example, to search a customer by first name, enter **firstName**. For the full list of values, refer to the [Customer Search Layout Mapping table](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/spi-customer-search-layout.html#customer-search-layout-mapping-table). ![The Form Element Textfield section with Field configured.](https://developer.salesforce.com/docs/media/retail-cloud/rt-pos-manage-spi-search-cms-config.png)

6. Fill in the rest of the fields. See [Cell Configuration in Layouts](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_manage_cell_config.htm&type=5) in _Salesforce Help_.

7. Save and publish your changes.

8. In CMS, go to **Apps** | **All**.

9. Edit the app configuration you want to have the search layout.

10. Go to **Modules** | **Clienteling**.

11. For Customer Search Layout, select the layout you've created. ![The Clienteling section of Point of Sale CMS showing the Customer Search Layout setting, where you can pick the one you created.](https://developer.salesforce.com/docs/media/retail-cloud/rt-pos-manage-spi-customer-search-layout.png)

## Customer Search Layout Mapping Table

The table below lists the fields that you would typically see on a Customer Search layout. It also lists the corresponding Point of Sale field value and a description for each field.

<table>
<col/>
<col/>
<col/>
<col/>
<thead>
  <tr>
    <th>
      Layout Field
    </th>
    <th>
      Point of Sale Field
    </th>
    <th>
      Location
    </th>
    <th>
      Description
    </th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>
      First Name
    </td>
    <td>
      firstName
    </td>
    <td>
      This field can be configured in the Default and Customized layout.
    </td>
    <td>
      Search a customer by their first name.
    </td>
  </tr>
  <tr>
    <td>
      Last Name
    </td>
    <td>
      lastName
    </td>
    <td>
      This field can be configured in the Default and Customized layout.
    </td>
    <td>
      Search a customer by their last name.
    </td>
  </tr>
  <tr>
    <td>
      Full Name
    </td>
    <td>
      fullName
    </td>
    <td>
      This field can be configured in the Default and Customized layout.
    </td>
    <td>
      Search a customer by their full name.
    </td>
  </tr>
  <tr>
    <td>
      Phone Number
    </td>
    <td>
      phone
    </td>
    <td>
      This field can be configured in the Default and Customized layout.
    </td>
    <td>
      Search a customer by their phone number.
    </td>
  </tr>
  <tr>
    <td>
      Email Address
    </td>
    <td>
      email
    </td>
    <td>
      This field can be configured in a customized layout.
    </td>
    <td>
      Search a customer by their email address.
    </td>
  </tr>
  <tr>
    <td>
      ZIP code
    </td>
    <td>
      postalCode
    </td>
    <td>
      This field can be configured in a customized layout.
    </td>
    <td>
      Search a customer by their ZIP code.
    </td>
  </tr>
  <tr>
    <td>
      Customer ID
    </td>
    <td>
      id
    </td>
    <td>
      This field can be configured in a Customized layout.
    </td>
    <td>
      Search a customer by their customer ID.
    </td>
  </tr>
  <tr>
    <td>
      Birthdate
    </td>
    <td>
      birthDate
    </td>
    <td>
      This field can be configured in a Customized layout.
    </td>
    <td>
      Search a customer by their birthdate.
    </td>
  </tr>
  <tr>
    <td>
      Search String
    </td>
    <td>
      searchString
    </td>
    <td>
      This field can be configured in a Customized layout.
    </td>
    <td>
      Search a customer by matching the entered value.
    </td>
  </tr>
</tbody>
</table>
