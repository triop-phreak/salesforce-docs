---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f167922da061a6b9e76c00f3dbb56752d34c7182d000d581e5d7166b98ecc0f5
title: Map Your Source Data to Accounting Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/asl_map_your_source_data_to_accounting_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.asl_map_your_source_data_to_accounting_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1aebaf2888f0e1c2f7bec3351fdc0df04423b6cb7464a4b0fa9ae8bfd4b93d3
description: Choose which source record fields to use for transaction journal records generation by mapping them to accounting set fields.
products:
  - Education
  - Cross Cloud
release: "264"
---
# Map Your Source Data to Accounting Sets

Choose which source record fields to use for transaction journal records generation by mapping them to accounting set fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="REQUIRED EDITIONS AND USER PERMISSIONS"><caption>REQUIRED EDITIONS AND USER PERMISSIONS</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Accounting Subledger</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To set up accounting sets: | Manage Accounting Subledger |

Before you start setting up accounting sets, make sure that the values on your source records don't exceed the allowed size in the target fields on the Transaction Journal object. For example, a Long Text Area field can contain values that are too large to store in a regular text field. Such values cause errors when the Accounting Subledger job runs. Also make sure that the source fields that you're planning to map to accounting sets exist and are of the expected type. For example, your source object must have a date type field to map to the accounting set's payment date.

For examples of accounting set configurations, see [Accounting Set Example Configurations](https://help.salesforce.com/s/articleView?id=sfdo.asl_acct_set_example_config.htm&release=264.0.0&type=5 "Review recommended accounting set mappings for common use cases.").

## Specify the Source Objects

1. From Setup, in the Quick Find box, enter Accounting Sets, and then select **Accounting Sets**.
2. Enter a name for your accounting set.
3. Select the number of source objects based on the object model that you want for the accounting set. See [Object Models for Accounting Sets](https://help.salesforce.com/s/articleView?id=sfdo.asl_object_models.htm&release=264.0.0&type=5 "Accounting sets enable you to specify which objects and fields store your source data and how to generate transaction journal records from it. It's a flexible approach that lets you map your financial data model to a logical data model, supporting from one to four objects, including the Fund Account object. Each accounting set represents a set of financial data, such as revenue from gifts or expenses from fees.").
4. Select the primary object and additional objects as needed, keeping in mind these requirements.
    - Each object that you select after the primary object must be related to the previously selected objects.
    - The secondary object must have a lookup or master-detail relationship to the primary object.
    - The tertiary object must have a lookup or master-detail relationship to both the primary and secondary objects.
    - The object that you choose as the fund object must have a lookup relationship to the tertiary object's fund object and is always the last object that you select.
    - You can select an object only one time. For example, if you map the Account object to the primary object, you can't select it for another object.
5. Click **Next**.

## Specify the Source Fields

Next, for each source object, map its fields to the accounting set's target fields.

1. If you're not already editing an accounting set, from Setup, in the Quick Find box, enter Accounting Sets, and then select **Accounting Sets**.
2. Next to the accounting set to configure, click ![Show Actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/resources-product/images/show_more_actions_icon.png), and then select **Edit**.
3. Click **Next**.
4. Select the name of the field on the source object that contains the data. The expected data type is indicated in parentheses, such as (Date) or (Checkbox). The dropdown only lists the source fields that match that data type.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2876e212">Accounting Set Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2876e215">Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Accounting Set Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2876e212 ">
              <p>Amount</p>
              <p style="margin-bottom:0;">(One- or two-object model)</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d2876e215 ">The primary object's revenue or expense amount.</td>

          </tr>
          <tr class="">
            <td data-label="Accounting Set Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2876e212 ">
              <p>Amount</p>
              <p style="margin-bottom:0;">(Three-object model)</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d2876e215 ">The primary object's revenue or expense amount, and the secondary object's allocation amount.</td>

          </tr>
          <tr class="">
            <td data-label="Accounting Set Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2876e212 ">
              <p>Amount</p>
              <p style="margin-bottom:0;">(Four-object model)</p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d2876e215 ">The primary object's overall amount, the secondary object's revenue or expense amount, and the tertiary object's allocation amount.</td>

          </tr>
          <tr class="">
            <td data-label="Accounting Set Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2876e212 ">Check/Reference Number</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d2876e215 ">The check or reference number that's recorded when the record is marked paid or written off. Make sure that the source data value is less than or equal to 40 characters.</td>

          </tr>
          <tr class="">
            <td data-label="Accounting Set Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2876e212 ">Committed Date</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d2876e215 ">The date on which the revenue or expense is first promised. If left empty, the default value is the date on which the Accounting Subledger job runs.</td>

          </tr>
          <tr class="">
            <td data-label="Accounting Set Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2876e212 ">Fund Name</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d2876e215 ">The name of the fund account to which the revenue or expense is allocated. It can also be an account number. Salesforce uses this value as the GL code. Make sure that the source data value is less than or equal to 100 characters.</td>

          </tr>
          <tr class="">
            <td data-label="Accounting Set Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2876e212 ">Generate Expected Revenue/Expense</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d2876e215 ">
              <p>Controls whether to apply accrual accounting or cash accounting to generate transaction journal records.</p>
              <ul>
                <li>If this checkbox is selected on the source record, Salesforce generates records for both scheduled and paid revenue and expenses.</li>
                <li>If this checkbox is deselected on the source record, Salesforce generates records only for paid revenue and expenses.</li>
              </ul>
              <p style="margin-bottom:0;">By default, this value is deselected.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Accounting Set Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2876e212 ">Payment is Paid</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d2876e215 ">If selected, the source record was marked as paid.</td>

          </tr>
          <tr class="">
            <td data-label="Accounting Set Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2876e212 ">Payment Method</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d2876e215 "> The payment method used. Make sure that the source data value is less than or equal to 255 characters.</td>

          </tr>
          <tr class="">
            <td data-label="Accounting Set Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2876e212 ">Payment Paid Date</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d2876e215 ">The date on which the record was paid.</td>

          </tr>
          <tr class="">
            <td data-label="Accounting Set Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2876e212 ">Scheduled Date</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d2876e215 "> The date on which the record is scheduled to be paid.</td>

          </tr>
          <tr class="">
            <td data-label="Accounting Set Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2876e212 ">Transaction Date</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d2876e215 ">
              <p>The date on which the revenue or expense is expected, received, or adjusted. The required mapping depends on the type of revenue or expense and the object model. </p>
              <ul>
                <li>Paid revenue or expense: In the four-object model, map an additional transaction date for the secondary object. Salesforce only uses this date for that payment or expense. Otherwise, it uses a single transaction date field for all source records. In all other object models, map the transaction date for the primary object.</li>
                <li>Expected revenue or expense: For all object models, Salesforce uses the transaction date that you mapped for the primary object for all source records.</li>
              </ul>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> If you mapped your own dates to the Transaction Date field, we recommend that you configure automation tools to set that date accordingly on your source records in response to other changes. For example, you can use Process Builder or Flow Builder to update the transaction date to the current date when someone creates a record or updates the payment date. Otherwise, Salesforce sets the transaction date to the date on which the accounting scheduled job runs.</div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Accounting Set Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2876e212 ">Written-Off</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d2876e215 "> If selected, the source record was marked as written off. By default, this value is deselected.</td>

          </tr>
        </tbody>
      </table>