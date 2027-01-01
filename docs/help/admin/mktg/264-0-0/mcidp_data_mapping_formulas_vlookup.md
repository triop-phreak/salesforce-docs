---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4cf7e2460f3f766d2a7c61a7322b2b50ef2f7e98cf6d179a5e5662fd7fb075c
title: VLOOKUP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_mapping_formulas_vlookup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_mapping_formulas_vlookup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9345f8700733c68fd60f8d41c1c63e7becde20ce873f36e39caa12cf26ed321
description: Use the VLOOKUP function to retrieve specific data from a table. You can use it when you’re mapping fields from your source file to Marketing Cloud Intelligence Data Pipelines.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# VLOOKUP

Use the VLOOKUP function to retrieve specific data from a table. You can use it when you’re mapping fields from your source file to Marketing Cloud Intelligence Data Pipelines.

VLOOKUP isn’t limited to the data stream where it’s applied, and it uses all dimensions to match data columns.

![VLOOKUP parameters](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_mapping_vlookup.png)

VLOOKUP takes three parameters:

- **ValueToSearch** (the CSV field)—The value used to match the two data columns. It can be `csv['']`, `dat['']`, or string.
- **searchDimension** (correlating dat field)—The name of the dimension where the value is being searched. If the dat\[''\] field is used as a value to search, it can’t contain VLOOKUP. For example, you can insert `csv ['Field_1']+ csv ['Field_2']` in the ValueToSearch parameter, and the formula searches for strings like 'AAA111' and 'CCC333'. However, the returnDimension must contain only one field.
- **returnDimension**—The value that is returned. Both the searchDimension and the returnDimension must be related to the same entity. The search and return values must be dimensions.

You can also use these optional parameters:

- **workspaceLevel** (true/false)—If true, VLOOKUP searches for the value in the entire workspace. When set to false, the function applies to the current data stream only. This option is useful when looking for a link between two dimensions by using an attribute or name field rather than a key as the common denominator.
- **concatvalue** (true/false)—If true, VLOOKUP concatenates multiple returned dimension values alphanumerically or chronologically. a comma-separated list. Because VLOOKUP can return only one value for each searchDimension, this option treats multiple dimension values as one value. You can then extract the values using a mapping formula or calculated dimension. If concatvalue is false, VLOOKUP presents the first value found.
- **{'streamfilter1', 'streamfilter2',...}**—You can limit the search to specific data streams. This parameter overrides the workspaceLevel parameter. You can also use the sign ‘%%’ as a placeholder for 1 or more characters, before, after or in the middle of the string. For example, type {‘%%Facebook%%’} in order to apply the formula on any data stream that includes the string “Facebook”
- **searchByConstantId (true/false)**—if true, VLOOKUP searches the data stream by the ID only. When false or empty, VLOOKUP searches by data stream name. If set to true and a data stream name was entered by mistake, the function searches by name. To search by ID, insert your ID in the {'streamfilter1', 'streamfilter2',..} parameter. The new data stream constant ID dimension remains constant and is not updated when recreating the data stream. To see the constant ID value, either add the dimension to the data stream list or query it in your tables.

You can use VLOOKUP to pull attributes from a classification data stream into another data stream in your workspace. A classification data stream often holds attributes that aren’t retrieved as part of the usual data upload. VLOOKUP makes it easy to link these attributes to their entity, harmonizing the attributes with the rest of your data.

To return multiple dimension values and insert the values into separate rows, use VLOOKUP\_UNNEST. VLOOKUP\_UNSET must be mapped to a dimension that holds a many-to-many relationship with the searched value, because the resulting returnDimension value holds a many-to-many relationship with the searched value. If the returned dimension is mapped to the entity’s key, a many-to-many relationship isn’t required. You can apply only one VLOOKUP\_UNNEST formula per data stream.

## VLOOKUP Example

You have two data streams—Data Stream 1 (Ads) and Data Stream 2 (Ads)—and each data stream has a file. The first file has two fields, Media Buy Key and Media Buy Size (1), and the other file has the same values for Media Buy Key, but includes two different dimensions: Media Buy Name and Media Buy Attribute (2). Both files have matching Media Buy Key values, allowing you to use VLOOKUP to display values for Media Buy Size with the dimensions from the other data stream.

![VLOOKUP example 1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_mapping_vlookup_ex1.png) ![VLOOKUP example 2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_mapping_vlookup_ex2.png)

In Data Stream 1 (Ads), your Media Buy Key is mapped to Media Buy Key, and Media Buy Size is mapped to Media Buy Size. (1)

![VLOOKUP Data Stream 1 example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_mapping_vlookup_ds1.png)

In Data Stream 2 (Ads), all three dimensions are mapped to Media Buy Size, where you can add the VLOOKUP function (2).

![VLOOKUP data stream 2 example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_mapping_vlookup_ds2.png)

In the Media Buy Size dimension, add the following formula: `VLOOKUP(csv['Media Buy Key'],[Media_Buy_Key],[Media_Buy_Size], true,true)`

`csv['Media Buy Key']` (1) contains the Media Buy Key values from the raw data in the second file. \[Media\_Buy\_Key\] (2) contains the Media Buy Key values from the first file. VLOOKUP looks for matching values between these two parameters and returns \[Media\_Buy\_Size\] (3)—the corresponding Media Buy Size values from the first file.

![VLOOKUP example matching values](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_mapping_vlookup_ds3.png)

After the formula returns the values you can see these values along with the rest of the dimensions.

![VLOOKUP values after applying formula](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_mapping_vlookup_ds4.png)

## VLOOKUP Usage

- Make sure that the values have no extra spaces. Apply the TRIM function to the source file fields in the VLOOKUP formula. For example:
    
    `VLOOKUP(TRIM(csv['ad_name']),[Main_Facebook_Lookup_2_Entity_Key],[Main_Facebook_Lookup_2_Entity_Attribute_01],true,true))`
- Nested VLOOKUP or VLOOKUPs conditioned on other VLOOKUPs in a mapping formula isn’t supported. Run each VLOOKUP formula in a separate data stream for best results. For example, this formula always returns VLOOKUP 3, and VLOOKUP 1 always stays empty. `IF(VLOOKUP 1 == ‘X’, VLOOKUP 2, VLOOKUP 3)` As long as the VLOOKUPs aren’t conditioned to one another, you can use more than one VLOOKUP in the mapping. For example, `(VLOOKUP 1 + VLOOKUP 2 + VLOOKUP 3)` returns the expected results.
- VLOOKUP doesn’t support calculated fields. VLOOKUP always returns String type values, even if a date field is being returned. Therefore, the demo value that MDP returns is a string with a ‘simulation mode’ value. Sometimes when trying to VLOOKUP a date and then parsing it, you get an ‘Unparseable date: “Simulation Mode”’ error after saving the mapping. You can resolve this by applying a variation of this formula:
    
    `var VLOOKUP= VLOOKUP(valueToSearch,searchDimension,returnDimension,workspaceLevel,concatValues); IF(VLOOKUP == 'Simulation mode',null,VLOOKUP)`
- When saving a data stream mapping, MDP runs mapping validation. During this process, the platform validates the mapping formulas with their values to make sure that all formulas run successfully.