---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82ed751e76fc5ae232c1ec151d927bac2b98db013012efdd2a9f90667d8993ca
title: Mapping Your Source Data in MDP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e668e3dcfdb37dc185ab3c92f9aafe6dfc105b5964db32606c8c7daf8b2d63c7
description: Mapping connects the source fields in your uploaded file to the corresponding Marketing Cloud Intelligence Data Pipelines fields. MDP uses machine learning algorithms to map your data. The mapping process is similar regardless of which method you use to upload your data, with some minor differences. If you’re using an API connector to upload your data, MDP automatically maps the fields for you, but you can make changes to the mapping. If you’re using TotalConnect, MDP identifies the most suitable data stream type according to your data and offers an initial mapping suggestion.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Mapping Your Source Data in MDP

Mapping connects the source fields in your uploaded file to the corresponding Marketing Cloud Intelligence Data Pipelines fields. MDP uses machine learning algorithms to map your data. The mapping process is similar regardless of which method you use to upload your data, with some minor differences. If you’re using an API connector to upload your data, MDP automatically maps the fields for you, but you can make changes to the mapping. If you’re using TotalConnect, MDP identifies the most suitable data stream type according to your data and offers an initial mapping suggestion.

- **[MDP View How Your Data Is Mapped](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_mapping_view.htm&release=264.0.0&type=5)**  
    On the mapping page, you can see all the fields that were mapped and unmapped in your data stream.
- **[Map a Source Field to a MDP Field](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_mapping_fields.htm&release=264.0.0&type=5)**  
    Map source fields to Marketing Cloud Intelligence Data Pipelines fields to connect the data and create a match between your source data and MDP.
- **[MDP Change the Data Stream Type](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_mapping_type.htm&release=264.0.0&type=5)**  
    All data in Marketing Cloud Intelligence Data Pipelines is categorized using data steam types. A data stream type is assigned automatically when data is uploaded. For example, if the data includes advertising data, such as clicks, impressions, and campaigns, MDP applies the Ads data stream type. You can change the data stream type if it isn’t correct, or use a different type.
- **[MDP Customize a Field](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_mapping_custom.htm&release=264.0.0&type=5)**  
    You can customize an existing data model field.
- **[MDP Use the Formula Editor to Map](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_mapping_formula.htm&release=264.0.0&type=5)**  
    You can apply formulas directly to your field mappings to perform complex manipulations of your data. The formulas are intuitive and use a similar syntax found in Excel. For more complex manipulations, you can also use MVEL, a Java-based expression language. You apply formulas during the mapping stage when creating data streams.
- **[MDP Mapping Actions](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_mapping_actions.htm&release=264.0.0&type=5)**  
    There are some handy actions you can apply when mapping. Some appear in the toolbar, while others can be found in the **More Actions** dropdown list.
- **[MDP Mapping Validations](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_mapping_validations.htm&release=264.0.0&type=5)**  
    TotalConnect and API data streams offer enhanced mapping validations during the Map to Model stage of data ingestion. The mapping validations allow you to check if there are errors or irregularities with your mapping. They also provide details on how you can rectify errors.
- **[Mapping Formulas](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_mapping_formulas.htm&release=264.0.0&type=5)**  
    Use the mapping formula editor to apply formulas directly in your mapping fields. Using functions in your mapping formulas, such as text and date functions, allows you to perform more complex manipulations to your data.
- **[Date Format Syntax](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_mapping_date_formats.htm&release=264.0.0&type=5)**  
    When setting up date formats in TotalConnect, you may need to convert textual data to dates using formulas. The PARSEDATE function can be used for the conversion. The function receives text containing the date information, and an expression that specifies how to construct the date using the text.
- **[Formula Operators](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_mapping_operators.htm&release=264.0.0&type=5)**  
    A formula is a mathematical relationship or rule expressed in symbols. With Marketing Cloud Intelligence Data Pipelines, you can use formulas to create calculated measurements and dimensions when mapping your data. Operators specify the type of calculation to perform on the terms in a formula—such as addition, subtraction, multiplication, or division.
- **[Mapping Functions in MDP](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_mapping_funcs.htm&release=264.0.0&type=5)**  
    Functions are used when creating mapping formulas, allowing you to perform complex manipulations to your data. These functions are available in Marketing Cloud Intelligence Data Pipelines and are divided into different groups to easily search for the function you’re looking for.
- **[Control Flow Operators in MDP](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_control_flow_operators.htm&release=264.0.0&type=5)**  
    Marketing Intelligence Data Pipelines supports an assortment of control flow operators, so you can perform advanced scripting operations. Aside from the custom functions that are supported in the formula editor, you can write formulas based in C and Java Script syntax to make more complex decisions.
- **[Mapping Geolocation Dimensions in MDP](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_mappinggeo.htm&release=264.0.0&type=5)**  
    Geolocation refers to the geographical location of an internet-connected device. Found from the user's IP address, geolocation includes information about the device user's location, such as country, region, and city.