---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca02c98d7365d05138b9f09fe709fa999df9fbd892a087cc30d9f8ef50ad5896
title: Prerequisites for Gift Planning in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_prerequisites_for_gift_planning.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_prerequisites_for_gift_planning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b65dd21bb560a207cdc3d73575394ce601469538a4be9fdbd1eefd0b3cf9021
description: Simplify the management of complex gift planning processes by turning on Gift Planning and Gift Agreements in Fundraising. To further improve the process, add related fields to the Fundraising page layouts. To keep gift values and gift types up-to-date, set up calculation and visualization for planned gift records.
products:
  - Education Cloud
release: "264"
---
# Prerequisites for Gift Planning in Education

Simplify the management of complex gift planning processes by turning on Gift Planning and Gift Agreements in Fundraising. To further improve the process, add related fields to the Fundraising page layouts. To keep gift values and gift types up-to-date, set up calculation and visualization for planned gift records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117842e42">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d117842e42 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d117842e42 ">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
                and <strong>Developer</strong> Editions with Education Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117842e90">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117842e93">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117842e90 ">To update Fundraising settings and page layouts and to assign permission sets to
              users:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d117842e93 ">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full
                  Access permission set</a></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117842e90 ">To configure flows:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d117842e93 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117842e90 ">To add Flexcards:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d117842e93 ">Omnistudio Admin</td>

          </tr>
        </tbody>
      </table>

## Set Up the Gift Planning App

1. In Setup, find and select **Fundraising Settings**.
2. Turn on **Gift Planning**.
3. Turn on **Gift Agreements**.
4. Add fields and related lists to page layouts.
    1. On the Gift Transaction object, add the Donor Gift Concept, Party Philanthropic Research Profile, and Gift Agreement fields, and add the Gift Stewardship related list.
    2. On the Gift Commitment object, add the Party Philanthropic Research Profile, Planned Gift, Donor Gift Concept, and Gift Agreement fields, and add the Gift Stewardship related list.
    3. On the Gift Soft Credit object, add the Party Philanthropic Research Profile field.
    4. On the Planned Gift object, add the Gift Stewardship related list.
    5. On the Gift Value Forecast object, add the Gift Actuarial Entry field.
5. Make the necessary objects and fields available to users.
    1. From Setup, find and select **Permission Sets**.
    2. Select the cloned version of the Education Cloud Full Access permission set that you assigned to Fundraising users.
        
        See [Fundraising Editions and Permissions](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&release=264.0.0&type=5 "Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.").
    3. Click **Object Settings**, and then click **Gift Stewardships**.
    4. In Tab Settings, select **Visible**.
    5. Select the object permissions that you want to assign.
    6. In Field Permissions, select the access that you want to assign.
    7. Save your changes.
    8. Similarly, configure the settings for the Gift Stewardship Activities, Gift Actuarial Entries, and Donor Gift Concept Opportunities objects. Also assign at least Read access to all fields on the Planned Gift object.
6. To make sure that users can add and view Flexcards on the Planned Gift record pages, assign Omnistudio permission sets.
    
    - To add Flexcards, users need the Omnistudio Admin permission set.
    - To view Flexcards, users need the Omnistudio User permission set.

## Set Up Calculation and Visualization for Planned Gifts

To set up calculation and visualization for planned gift records, you work in the Gift Planning app, the Planned Gift Lightning page, and Flow Builder. You also populate planned gift data in bulk. These tasks make sure that all of the gift types have the correct data and that flows calculate the correct values.

1. Confirm that the Planned Gift Insights Flexcard is on the Planned Gift Lightning page.
    
    The Planned Gift Insights Flexcard dynamically renders child Flexcards for specific gift types. If the parent Flexcard isn't on the record page, add it. See [Add a Flexcard to a Lightning Page](https://help.salesforce.com/s/articleView?id=xcloud.os_activateconfigureand_publish_flexcards_24744.htm&language=en_US).
2. Create your own active version of the Update Planned Gift When Expectancy Changes flow.
    
    This flow calculates present, deferred, and future values and updates planned gift records when the Expectancy field changes.
3. To make sure that automations calculate present, deferred, and future gift values correctly, populate these fields on your planned gift records in bulk.
    
    Use Data Loader, an Apex script, or another method of your choice.
    
    - Principal Amount
    - Net Return Rate
    - Payout Rate
    - Term
    - Discount Rate
    - Deferral Period
    - Expectancy
    - Face Value
    - Principal Percentage
    - Expected Estate Value
4. To make sure that automations calculate annuity rates correctly, create a planned gift annuity rate record and populate the Rate field for these gift types: Immediate Gift Annuity and Deferred Gift Annuity.
5. To make sure that planned gift records of different types show the correct data, populate type-specific fields in bulk.
    
    Use Data Loader, an Apex script, or another method of your choice. To learn which fields need data insertion for specific gift types, see [Visualizations for Planned Gift Types](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_visualizations_for_gift_types.htm&release=264.0.0&type=5 "The planned gift record page offers dynamic visualizations that automatically adapt to the structure of specific gift types. Select a gift type to get a Flexcard that shows only the fields that matter most, which streamlines review and data entry.").

SEE ALSO

- [Omnistudio Flexcards](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_flexcards_24388.htm&language=en_US)