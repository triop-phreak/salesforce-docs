---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b34dd5347e8247a2174e80cffa52236ebd28d9a3f62b13c7ed56d9cacae3ebd6
title: Map Geolocation Dimensions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_mappinggeo_dims.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_mappinggeo_dims.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe6d34378e760d25aa17cf0071cfa5891ea5a7cf33f2b2d3b83ed342ab697ab2
description: If your data stream contains geolocation information, you can use the different geolocation dimensions when mapping.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Map Geolocation Dimensions

If your data stream contains geolocation information, you can use the different geolocation dimensions when mapping.

1. On the **Import** tab, select **Data Streams List**.
2. Create a data stream or edit one.
3. To enter the **Mapping** page, click **Map to Model**. All geolocation dimensions are located under Dimensions.
    
    ![Geolocation dimensions in Map to Model page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_mapgeo_dims.png)
    
    The types of geolocation dimensions differ from country to country because each country has its own way of gathering geographical data. These geolocation dimensions can be mapped:
    
    - **Country**: A dimension that must be mapped as a predefined field. You can then map any other additional granularity that you want, such as region, city, ZIP code, and so on.
    - **Location Level**: No longer needed.
    - **Location Value**: No longer needed.
    - **Region**: Differs by country. For example, states in the US, provinces in Canada, and so on.
    - **DMA/Metro**: Not available for all countries.
    - **City**: Differs by country.
    - **Zip Code**: Not valid for all countries.
    - **Neighborhood**: Not valid for all countries.
    
    Each dimension has its own properties as well. Some are hard-coded, while others can be edited manually. To view a dimension’s properties, select the dimension, and then on the right-hand side of the page, expand the Default Value dropdown list to view the options. For example, here are the attributes of Country.
    
    ![Default dimension values](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_mapgeo_default.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/images/icon_note.png)
    
    Note Make sure that you always map at the most granular level. For example, if both country and city are present in the uploaded data, map both of them.