---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b7a94aefd0c5e88c2be75fd92c86e7133df14d61ad4f0b4ef6bdbc2286a85e8
title: Create a Building Energy Intensity Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_bei.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_bei.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 710d537dc16a394cd0c16fa92a739be0a195aabd9cbdfc94f740623c8474ec79
description: Create a building energy intensity (BEI) record for your commercial buildings. Net Zero Cloud uses the building location, size, date range, and asset type to calculate the building’s energy intensities.
products:
  - Net Zero
release: "264"
---
# Create a Building Energy Intensity Record

Create a building energy intensity (BEI) record for your commercial buildings. Net Zero Cloud uses the building location, size, date range, and asset type to calculate the building’s energy intensities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note We recommend using BEI Builder to create building energy intensity records in Net Zero Cloud. See [Create a Building Energy Intensity Record Using BEI Builder](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_bei_using_bei_builder.htm&release=264.0.0&type=5 "BEI Builder calculates an average of energy intensity values across most of the fuels within the energy use records according to the filter criteria, such as the reporting date range, building size category, building asset type, and general location of your buildings."). If you want to use the method described here or a Bulk API process to create building energy intensity records, ensure that your location and asset type data exactly matches and aligns with the stationary assets that you want to bring into the building energy intensity record calculations. Otherwise, building energy intensity records don’t include all available energy use records.

In a building energy intensity record, the intensity values are calculated based on the data in your energy use records for commercial buildings that align with the filter range.

To create a building energy intensity record:

1. From Building Energy Intensities, click **New**.
2. Select a record type, and then click **Next**.
3. Enter a name for your building energy intensity record.
4. Enter either the business region or the country and state.
5. If you want to include energy use records that are created through the data gap filling process, select **System Generated Energy Use Records Included**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note We recommend averaging building energy intensity values across energy use records that have known energy values and haven’t been estimated using data gap filling. Averaging across energy use records that include records created in the data-gap-filling process can cause inaccurate intensity average calculations.
6. Select the building size category record for the stationary asset.
    
    If you don't have a defined building size category, define the category.
7. Save your changes.
    
    Saving a building energy intensity record doesn’t automatically populate the intensity values for the record.
8. To calculate the energy intensity values, select Recalculate from the actions menu.
9. Save your changes.

To prevent any modifications to the data, you can lock your record. For more information, see [Lock a Building Energy Intensity Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_lock_bei.htm&release=264.0.0&type=5 "Building energy intensity records can be locked to ensure that they aren’t updated accidentally or by an automated process.").

#### See Also

- [Lock a Building Energy Intensity Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_lock_bei.htm&release=264.0.0&type=5 "Building energy intensity records can be locked to ensure that they aren’t updated accidentally or by an automated process.")
- [Recalculate a Building Energy Intensity Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_recalc_bei.htm&release=264.0.0&type=5 "Recalculate your building energy intensity records whenever you update your data.")
- [Set Up Record Types for Net Zero Cloud](https://help.salesforce.com/s/articleView?id=netzero_setup_record_types.htm&language=en_US)