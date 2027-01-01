---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 785d868086a906aa8234634778f245b9ef249180707ed7c9c8797f0c75c8da7e
title: Configure a Usage-Based Product with Guided Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_configure_usage_product_with_guided_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_configure_usage_product_with_guided_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac158c58b001e1f086787565220020f40dd4f3e45cac61008585a4fda5ccfe1b
description: Follow the guided workflow to create the related records required for your usage-based product. These records complete the product setup so that you can start selling quickly.
products:
  - Revenue Cloud
release: "264"
---
# Configure a Usage-Based Product with Guided Workflow

Follow the guided workflow to create the related records required for your usage-based product. These records complete the product setup so that you can start selling quickly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a> or <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license and the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d191249e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d191249e76 ">To use guided workflow with <span>Revenue Cloud</span> Advanced license:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d191249e76 ">
              <p>Product Catalog Management Designer</p>
              <p>Rate Management Design Time User</p>
              <p style="margin-bottom:0;">Usage
                Design User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d191249e76 ">To use guided workflow with <span>Revenue Cloud</span> Advanced and <span>Revenue Cloud</span> Billing
              license:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d191249e76 ">
              <p>Product Catalog Management Designer</p>
              <p>Rate Management Design Time User</p>
              <p style="margin-bottom:0;">Usage
                Management Designer</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you use the workflow, configure organization-wide defaults for these objects. See [Configure Record Sharing](https://help.salesforce.com/s/articleView?id=ind.qocal_usageselling_record_sharing_settings.htm&type=5&language=en_US).

 
| Object | Organization-Wide Defaults |
| --- | --- |
| Unit of Measure | Public Read/Write |
| Unit of Measure Class | Public Read/Write |
| Usage Resource | Public Read/Write |
| Usage Aggregation Policy | Public Read/Write |
| Usage Overage Policy | Public Read/Write |
| Rating Frequency Policy | Public Read/Write |
| Usage Commitment Policy | Public Read/Write |
| Usage Grant Refresh Policy | Public Read/Write |
| Usage Grant Rollover Policy | Public Read/Write |

#### See Also

- [Rate Cards and Rate Card Entries](https://help.salesforce.com/s/articleView?id=ind.rm_rate_cards_and_rate_card_entries.htm&type=5&language=en_US)
- [Manage Product Selling Model in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_selling_model.htm&type=5&language=en_US)
- [Define Prices in Price Books](https://help.salesforce.com/s/articleView?id=ind.pricing_define_prices_in_price_books.htm&type=5&language=en_US)
- [Decision Tables for Rate Cards](https://help.salesforce.com/s/articleView?id=ind.rm_prereqs_to_build_rating_procedures.htm&type=5&language=en_US)

## Initiate the Guided Workflow

1. From the App Launcher, find and select **Products**.
2. Go to an anchor or pack product page, and then click **Configure Usage Properties**.
    
    The Configure Usage Properties page appears with sections to add usage product related records, such as product usage resources and product usage grants.

## Add or Create Product Usage Resources

To create product usage resources, you can either add existing usage resources or create new resources.

1. To add existing usage resources, in the Product Usage Resources pane, click **Add**.
2. In Add Usage Resources, select the resources, and then click **Add**.
3. If there are no resources available, click **New**.
4. Enter a name for the resource, and select a unit of measure class and a default unit of measure.
    
    To ease setup, out-of-the-box policies, such as a Usage Aggregation Policy and Usage Overage Policy, are autopopulated. If the autopopulated policies don't meet your requirements, you can create or select different policies.
5. Click **Add**.
    
    The product usage resource record is created and added to the Product Usage Resources list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note When you associate usage resources with a product, the related product usage resource record is created by default at 12:00 AM in your locale. For example, if your user in Germany selects a usage resource with a product on March 25, 2026, the product usage resource is created with an Effective Start Date of 25.03.2026 12:00 AM.

## View and Define Usage Resource Details and Policies

While the product usage resource records are in the draft state, you can update their properties.

1. In the Product Usage Resource pane, select a record.
    
    The right panel shows details of the selected record.
2. In the Product Usage Resource section, configure the effective start date and end date.
3. Review the autopopulated policies related to the product usage resource.
    
    The policies are autopopulated with default lookups based on the selected usage resource. If the autopopulated policies don't meet your requirements, you can create or select different policies. The policies section isn't shown for pack products.
4. To save product usage resource and product usage resource policy record changes, under the Product Usage Resource section, click **Save**.
    
    The action also creates the product usage resource policy record.

## Configure Product Usage Grants

Define the grants provided with the product usage resource and the policies governing them.

1. In the Usage Grant section, enter the grant quantity, validity period term and unit, and effective period.
2. Review the autopopulated grant policies that are provided out of the box.
    
    If the autopopulated policies don't meet your requirements, you can create or select different policies.
3. To save the product usage grant record, under the Product Usage Grant Details section, click **Save**.
    
    The product usage grant record is saved and added to the Product Usage Grants list in the right panel.
4. To edit an existing product usage grant:
    1. In the Product Usage Grants list, from the quick actions menu for a record, click **Edit**.
    2. In the Product Usage Grant Details section, update the required fields.
    3. Save your changes.

## Validate and Activate Usage Product and Related Records

When you activate the usage records, the system runs cross-object validations to evaluate if all records work together. If the system detects issues, such as overlapping effective dates between product usage resource and product usage grant records, the errors are shown with error icons.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Before you can successfully activate your product, you must create and associate an active Product Selling Model (PSM), price book (PB), and Rate Card Entry (RCE) records.

1. Click **Activate**.
2. If there are validation errors, resolve them by updating draft records.
3. Click **Activate** again.

These usage records get activated.

- Usage Product
- Usage Resource
- Product Usage Resource
- Product Usage Resource Policy
- Product Usage Grant

If you've created new records for units of measure, unit of measure class, rate card entry, or any policy for product usage resource or product usage grant, they also get activated.

Manually refresh the decision tables used for the rate card and rate card entries.