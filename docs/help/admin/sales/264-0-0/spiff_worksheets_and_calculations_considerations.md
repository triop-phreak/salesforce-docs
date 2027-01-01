---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2cef1ad23049b5063afc21d6e020bfcfcbe2fbf154ab1b92660596bed9f092a4
title: Considerations for Worksheets and Worksheet Calculations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_worksheets_and_calculations_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_worksheets_and_calculations_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8da9756eafbe0f9a8b07bd7289f7cd8aca6aa8bbe2b99827ff52b3b77ef19113
description: Worksheets provide the functionality to create calculations that produce a single output. Worksheet calculations are flexible and can be used in data filters, other worksheet fields, and in datasheet fields tied to objects on unrelated plans.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Considerations for Worksheets and Worksheet Calculations

Worksheets provide the functionality to create calculations that produce a single output. Worksheet calculations are flexible and can be used in data filters, other worksheet fields, and in datasheet fields tied to objects on unrelated plans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

Worksheets are more structured than spreadsheets. Worksheet fields have version history and calculations are contextual to the time period, plan, and user. Worksheet calculations aren’t associated with individual record details, or details that are specific to a particular table or object. Maybe you want a constant number or a sum of other numbers and you want them to be globally available. Worksheet calculations are also referred to as global, general, or statement calculations.

Here are some examples of how you can use worksheet calculations.

- Store constant values such as flat rates or other filter values.
- Maintain short lists of values to be used in other calculations and filters.
- Create a snapshot for the selected context similar to a miniature statement view.
- View total renewals closed this month.

When working in Designer, worksheet calculations can be performed within a worksheet. The organization of worksheets can be handled in various ways, depending on your preference and requirements. One approach is to create a worksheet dedicated to a specific plan where all the calculations related to that plan are consolidated.

Another option is to employ rule-based worksheets where calculations for each rule are segregated into separate worksheets. For optimal calculation organization and maintenance, you can create a top-level worksheet that houses common calculations shared across multiple rules.

Keep these recommendations in mind before working with worksheets and calculations.

- Adding headers to rows or columns helps you to group similar calculation types so that the information is easy to find.
- Give calculations logical display names. API names are required to be unique but display names aren’t. If the API name is updated, the display name is synced and is updated as well. If the display name is changed and doesn’t match the API name, any subsequent changes to the API name aren’t pushed to the display name. The tag icon in the top-right corner makes the names visible on each cell.
- View all the calculations that exist on a worksheet by turning on Show Fields in the left panel.
- If a worksheet calculation is used in a payout rule it can be displayed as a metric card on the rep statement. Turn on any calculations you want to display from Edit Metrics.