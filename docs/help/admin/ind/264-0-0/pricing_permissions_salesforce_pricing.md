---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1dd97165e42fc1b0ec38468adfa39643d5fa4cdc3041999023b21d0ca2f3fdc0
title: Salesforce Pricing Editions, Permission Sets, and Personas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_permissions_salesforce_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_permissions_salesforce_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70a376a4ddeb377df32d52edf6422064fb4cf0c8e4bf0be79d4de20f93aedaaa
description: Salesforce Pricing uses permission sets to ensure different user roles have the specific access they need. By assigning the right permission set licenses, organizations can securely manage pricing functionalities, giving each user the necessary access to complete their tasks.
products:
  - Revenue Cloud
release: "264"
---
# Salesforce Pricing Editions, Permission Sets, and Personas

Salesforce Pricing uses permission sets to ensure different user roles have the specific access they need. By assigning the right permission set licenses, organizations can securely manage pricing functionalities, giving each user the necessary access to complete their tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

Before you begin creating users and profiles, and assigning them, we recommend checking out these resources.

- [View and Manage Users](https://help.salesforce.com/s/articleView?id=platform.admin_users.htm&language=en_US)
- [Create or Clone Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_cloning.htm&language=en_US)
- [View and Manage Your Permission Set Licenses](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_view.htm&type=5&language=en_US)

## User Interface

Salesforce Pricing is available in Lightning Experience.

## Supported Products and Editions

Here's a list of products that provide access to Salesforce Pricing.

 
| product | editions |
| --- | --- |
| Health Cloud | Enterprise, Unlimited, and Developer |
| Communications Cloud | Enterprise, Unlimited, and Developer |
| Energy & Utilities Cloud | Enterprise, Unlimited, and Developer |
| Insurance Cloud | Enterprise, Unlimited, and Developer |
| Financial Services Cloud | Enterprise, Unlimited, and Developer |
| Media Cloud | Enterprise, Unlimited, and Developer |
| Asset Service Lifecycle Management | Enterprise, Unlimited, and Developer |

## Create Users and Profiles

To begin, create users for Salesforce Pricing. Then assign users the appropriate permission sets. To help you plan, refer to the Salesforce Pricing Personas table.

When you create a user, you must also assign a profile. Profiles define default settings for users. Some organizations create their own profiles, while others choose to use profiles included with Salesforce.

Remember, users can have only one profile, but can have many permission sets assigned to them.

## Assign Permission Sets

Assign permission sets to your users. Refer to this table for guidance on what permission sets are required for common Salesforce Pricing personas.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d239180e227">persona</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d239180e230">DESCRIPTION</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d239180e233">PERMISSION SET LICENSE NAME</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d239180e227 ">Salesforce Pricing Admin</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d239180e230 ">
              <p>The pricing admin can: </p>
              <ul>
                <li>Turn on Salesforce Pricing</li>

                <li>Create and manage all Salesforce Pricing objects and features </li>

                <li>Manage pricing recipes and decision tables and their mappings in a pricing
                  recipe</li>

                <li>Turn on Price Waterfall and Price Waterfall Persistence</li>

              </ul>
            </td>

            <td data-label="PERMISSION SET LICENSE NAME" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d239180e233 ">
              <p>Salesforce Pricing Admin</p>
              <p style="margin-bottom:0;">Salesforce Pricing Design Time User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d239180e227 ">Salesforce Pricing Design Time User </td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d239180e230 "> The pricing designer has access to all pricing elements and the pricing
              procedure feature. </td>

          </tr>
          <tr class="">
            <td data-label="persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d239180e227 ">Salesforce Pricing Run Time User</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d239180e230 "> The pricing run time designer has read-only access to pricing data and can
              call Salesforce Pricing APIs. </td>

            <td data-label="PERMISSION SET LICENSE NAME" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d239180e233 ">
              <p style="margin-bottom:0;">Salesforce Pricing Run Time User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d239180e227 ">Salesforce Pricing Analyst</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d239180e230 "> The pricing analyst can access the Price Management app. They also have the
              create, read, update, and delete access to the records created on Salesforce
              Pricing. </td>

          </tr>
        </tbody>
      </table>